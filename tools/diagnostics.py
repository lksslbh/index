"""Independent optional hardware reductions. No reducer can add points to a score."""

from __future__ import annotations

from itertools import pairwise
from statistics import mean, median, pstdev

from tools.protocol import HARDWARE, applicable, nearest, number, require, validate_diagnostics


# A field can name its observations directly instead of requiring a precomputed scalar.
# Arguments ending in [] are ordered arrays, not already-aggregated values.
RECIPES = """
minimum_working_artifact sum_kib release_file_bytes[]
growth_per_feature growth extended_kib baseline_kib features_added
marginal_update_payload sum_kib transferred_bytes[]
unchanged_content_invalidated percent refetched_unchanged_bytes unchanged_bytes
duplicate_output_bytes sum_kib repeated_file_bytes[]
private_dependency_footprint sum_mib private_dependency_bytes[]
fresh_machine_increment difference installed_used_mib baseline_used_mib
temporary_installation_peak peak_delta used_mib[] baseline_mib
extraction_throughput ratio expanded_mib elapsed_s
largest_initial_chunk largest_kib compressed_chunk_bytes[]
lazy_route_payload sum_kib second_route_bytes[]
source_map_footprint sum_kib map_bytes[]
repeated_module_bytes sum_kib repeated_module_bytes[]
executable_code_section sum_kib code_section_bytes[]
embedded_static_data sum_kib data_section_bytes[]
cpu_time_per_operation ratio tree_cpu_ms operations
kernel_time_share percent kernel_cpu_ms total_cpu_ms
cycles_per_operation ratio cycles operations
instructions_per_operation ratio retired_instructions operations
instructions_per_cycle ratio retired_instructions cycles
last_level_cache_misses per_thousand misses instructions
branch_misprediction_rate percent mispredictions retired_branches
context_switches ratio switches operations
runnable_wait_p95 p95 ready_wait_ms[]
idle_wakeups ratio wakeups idle_s
thread_migrations ratio migrations operations
scaling_efficiency scaling multicore_ops_s single_core_ops_s cores
peak_private_resident_memory maximum private_mib[]
proportional_resident_memory maximum pss_mib[]
memory_over_time integral elapsed_s[] rss_mib[] operations
allocated_bytes ratio total_allocated_kib operations
allocation_rate ratio allocations operations
minor_page_faults ratio minor_faults operations
major_page_faults ratio major_faults operations
peak_swap_footprint maximum swap_mib[]
memory_recovery_time settle elapsed_ms[] rss_mib[] baseline_mib
working_set_under_pressure minimum passing_limits_mib[]
memory_bandwidth ratio dram_read_plus_write_gib elapsed_s
collection_frequency per_thousand collections operations
longest_gc_pause maximum pauses_ms[]
post_collection_live_heap median live_mib[]
gpu_execution_per_frame mean gpu_ms[]
gpu_queue_delay_p95 p95 queue_wait_ms[]
draw_calls ratio submissions frames
texture_transfer_volume ratio transferred_mib frames
pixels_repainted percent repaint_pixels viewport_pixels
overdraw ratio fragments final_pixels
style_recalculation mean restyle_ms[]
layout_duration mean layout_ms[]
compositing_duration mean composition_ms[]
input_to_photon_p95 p95 physical_latency_ms[]
frame_pacing_variability deviation intervals_ms[]
longest_visible_stall maximum intervals_ms[]
frame_deadline_misses_at_120_hz percent missed_slots scheduled_slots
time_to_first_correct_frame difference verified_frame_ms launch_ms
multi_window_memory_slope growth final_mib initial_mib windows_added
physical_device_reads ratio read_mib operations
physical_device_writes ratio written_mib operations
temporary_workspace_peak maximum temporary_mib[]
filesystem_calls ratio calls operations
i_o_wait_p95 p95 wait_ms[]
write_amplification ratio device_bytes logical_bytes
reused_connection_latency median repeated_request_ms[]
connection_establishment median handshake_ms[]
protocol_overhead growth total_kib body_kib requests
streaming_chunk_gap_p99 p99 chunk_gaps_ms[]
backlog_drain_time difference baseline_restored_ms burst_ended_ms
retransmission_rate percent retransmissions data_segments
cold_tail_latency_p95 p95 cold_ms[]
cold_to_warm_penalty relative_median cold_ms[] warm_ms[]
burst_slowdown relative_p95 burst_ms[] normal_ms[]
tail_amplification tail latency_ms[]
sustained_throughput_loss reduction initial_ops_s final_ops_s
repeatability dispersion matched_rounds[]
queue_wait_p95 p95 queue_ms[]
worker_memory_increment growth final_mib initial_mib workers_added
maximum_throughput_within_deadline maximum passing_throughputs[]
shutdown_to_release difference released_ms shutdown_ms
build_cache_hit_ratio percent reused_modules eligible_modules
build_read_amplification ratio bytes_read changed_source_bytes
inter_process_transfer_rate ratio verified_mib elapsed_s
compilation_memory_peak maximum compilation_rss_mib[]
cold_code_cache_gain reduction uncached_ms cached_ms
event_loop_lag_under_cpu_load p99 timer_delay_ms[]
idle_power_above_baseline difference app_idle_w system_idle_w
peak_active_power maximum rolling_second_w[]
launch_energy ratio net_joules starts
frame_energy per_thousand net_joules presented_frames
time_to_throttling difference limit_event_s start_s
frequency_retention percent final_mhz initial_mhz
temperature_rise difference steady_c baseline_c
thermal_recovery cooldown elapsed_s[] sensor_c[] baseline_c
"""
METHODS = {
    "sum_kib": "Sum bytes and divide by 1,024",
    "sum_mib": "Sum bytes and divide by 1,048,576",
    "largest_kib": "Largest file divided by 1,024",
    "growth": "Difference per added unit",
    "percent": "First counter divided by second, times 100",
    "difference": "First value minus second",
    "peak_delta": "Peak minus baseline",
    "ratio": "First value divided by second",
    "per_thousand": "First value divided by second, times 1,000",
    "scaling": "Throughput relative to ideal linear scaling, as a percentage",
    "integral": "Trapezoid integral per completed operation",
    "settle": "First return within 10% of baseline for at least five seconds",
    "cooldown": "First return within 2 °C of baseline",
    "relative_median": "Ratio of medians",
    "relative_p95": "Ratio of nearest-rank p95 values",
    "tail": "Nearest-rank p99 divided by the median",
    "reduction": "Percentage reduction from the first reading to the second",
    "dispersion": "Median absolute deviation divided by median, times 100",
    "median": "Median",
    "mean": "Arithmetic mean",
    "deviation": "Population standard deviation",
    "p95": "Nearest-rank 95th percentile",
    "p99": "Nearest-rank 99th percentile",
    "maximum": "Maximum",
    "minimum": "Minimum",
}


def definitions():
    by_key = {k.split(".")[1]: k for k in HARDWARE if HARDWARE[k].get("extension")}
    result = {}
    for line in RECIPES.strip().splitlines():
        key, method, *params = line.split()
        ref = by_key[key]
        require(ref not in result and method in METHODS, f"invalid recipe {key}")
        result[ref] = dict(method=method, summary=METHODS[method], inputs=params)
    require(set(result) == set(by_key.values()), "diagnostic recipe coverage")
    return result


RECIPES_BY_REF = definitions()


def ratio(a, b):
    require(b > 0, "nonpositive diagnostic denominator")
    return a / b


def percentile(a, percent):
    require(len(a) >= 100 // (100 - percent), f"too few observations for p{percent}")
    return nearest(a, percent)


def timeline(x, y):
    require(len(x) == len(y) and len(x) > 1, "expected parallel time and value series")
    require(all(b > a for a, b in pairwise(x)), "nonmonotonic time")


def recover(times, values, limit, hold):
    timeline(times, values)
    start = None
    for t, v in zip(times, values, strict=True):
        if v > limit:
            start = None
        elif start is None:
            start = t
        if start is not None and t - start >= hold:
            return start
    raise ValueError("recovery not observed, record the timeout in evidence and omit the reading")


def reduce_inputs(spec, observations):
    params = spec["inputs"]
    keys = [k.removesuffix("[]") for k in params]
    require(set(observations) == set(keys), f"expected diagnostic fields {keys}")
    args = [observations[k] for k in keys]
    for name, value in zip(params, args, strict=True):
        if name.endswith("[]"):
            require(isinstance(value, list) and value and all(number(x) for x in value), name)
        else:
            require(number(value), name)
    method = spec["method"]
    a = args[0]
    if method == "sum_kib":
        return sum(a) / 1024
    if method == "sum_mib":
        return sum(a) / 1024**2
    if method == "largest_kib":
        return max(a) / 1024
    if method == "median":
        return median(a)
    if method == "mean":
        return mean(a)
    if method == "maximum":
        return max(a)
    if method == "minimum":
        return min(a)
    if method == "deviation":
        require(len(a) > 1, "need at least two intervals")
        return pstdev(a)
    if method in ("p95", "p99"):
        return percentile(a, int(method[1:]))
    if method == "tail":
        return ratio(percentile(a, 99), median(a))
    if method == "dispersion":
        require(len(a) >= 2, "need repeated observations")
        mid = median(a)
        return 100 * ratio(median(abs(x - mid) for x in a), mid)
    b = args[1]
    if method == "ratio":
        return ratio(a, b)
    if method == "percent":
        return 100 * ratio(a, b)
    if method == "per_thousand":
        return 1000 * ratio(a, b)
    if method == "difference":
        return a - b
    if method == "peak_delta":
        return max(a) - b
    if method == "reduction":
        return 100 * ratio(a - b, a)
    if method == "relative_median":
        return ratio(median(a), median(b))
    if method == "relative_p95":
        return ratio(percentile(a, 95), percentile(b, 95))
    c = args[2]
    if method == "integral":
        timeline(a, b)
        return ratio(sum((a[i] - a[i - 1]) * (b[i] + b[i - 1]) / 2 for i in range(1, len(a))), c)
    if method == "growth":
        return ratio(a - b, c)
    if method == "scaling":
        return 100 * ratio(a, b * c)
    if method == "settle":
        return recover(a, b, 1.1 * c, 5000)
    if method == "cooldown":
        return recover(a, b, c + 2, 0)
    raise ValueError("unknown diagnostic method")


def diagnostic_values(track, readings):
    require(isinstance(readings, dict), "expected diagnostic map")
    result = {}
    for key, value in readings.items():
        require(key in HARDWARE and applicable(HARDWARE[key], track), f"unsupported diagnostic {key}")
        if isinstance(value, dict):
            require(key in RECIPES_BY_REF, f"supply a measured scalar for {key}")
            value = reduce_inputs(RECIPES_BY_REF[key], value)
        result[key] = value
    validate_diagnostics(track, result)
    return result

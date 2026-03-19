export interface LatencyResponse {
  id: number;
  project_id: number;
  status_code: number;
  latency_ms: number;
  is_up: boolean;
  created_at: Date;
}

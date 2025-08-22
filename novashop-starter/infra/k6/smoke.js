import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { vus: 5, duration: '30s' };

export default function () {
  const res = http.get('http://localhost:8080/actuator/health');
  check(res, { 'status is 200 or 401/404 acceptable': (r) => [200,401,404].includes(r.status) });
  sleep(1);
}

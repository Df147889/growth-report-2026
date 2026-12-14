TOK=$(printf "protocol=https\nhost=github.com\n\n" | git credential fill | sed -n 's/^password=//p')
SHA=$1
for i in $(seq 1 60); do
  R=$(curl -s -H "Authorization: Bearer $TOK" "https://api.github.com/repos/Df147889/growth-report-2026/actions/runs?per_page=1")
  echo "$R" | grep -q "\"head_sha\": \"$SHA\"" && echo "$R" | grep -q '"status": "completed"' && { echo "$R" | grep -m1 '"conclusion"'; exit 0; }
  sleep 10
done; echo timeout

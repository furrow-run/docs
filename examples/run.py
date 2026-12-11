# Run your agent from Python with furrow.py, the small add-on in the furrow repo (runner/python/furrow.py).
# It calls the runner, so it needs Node 22+.
# Everything runs on this computer; the summary goes to your team's dashboard.
import os
from furrow import run

result = run(
    agent=os.environ.get("FURROW_AGENT", "python my_agent.py"),
    # a plugged-in app from the store (its id is on its store page), all its tasks or "app_xxxx/<task id>"
    tasks=[os.environ.get("FURROW_APP", "app_xxxx")],
    tries=2,
    name="my-python-agent",
    key=os.environ["FURROW_API_KEY"],
    api=os.environ.get("FURROW_API"),
)
print(f'{result["run"]["id"]}: {result["summary"]["passed"]}/{result["summary"]["done"]} passed')

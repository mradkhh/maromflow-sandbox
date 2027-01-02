# Restarts

## What a restart is

A restart stops a running system and then starts it again.
The system can be a computer, a server or a single program.
A planned restart is chosen by a person or a schedule.
An unplanned restart follows a crash or a loss of power.
A clean restart lets programs finish their work first.
A forced restart stops them at once.
After the stop, the system loads again from the beginning.
Programs set to start on their own come back.
Other programs must be started by hand.
A reload is not a restart: it reads settings without stopping.

## What is kept

Data already written to disk is usually kept.
Saved files remain where they were.
Installed programs remain installed.
Settings stored in configuration files are read again.
Committed database transactions survive.
Messages in a durable queue wait to be handled.
Logs written to disk can be read afterwards.
Scheduled jobs that are stored on disk stay scheduled.
A disk that lives only in memory does not count as disk.
Temporary folders may be cleared, so do not rely on them.

## What is lost

Everything held only in memory is gone.
Unsaved changes in open files are usually lost.
Variables set in a running shell disappear.
Caches in memory start empty, so the first requests may be slow.
Open network connections are closed.
Sign-in sessions kept in memory end.
Running commands stop and do not resume by themselves.
Uncommitted database transactions are rolled back.
Data still waiting to be written may be lost in a forced restart.
Messages in a queue held only in memory are dropped.

## How to check

Check that the system restarted: look at how long it has been up.
On Linux, `uptime` shows the time since the computer started.
`systemctl status <name>` shows when a service last started.
`journalctl -b` shows the log of the current boot.
`journalctl -b -1` shows the previous boot, if logs are kept on disk.
Check that each needed program is running.
`systemctl --failed` lists the units that did not start.
Open the application and try one ordinary action.
Compare recent data with what you expect to find.
Read the logs for errors written since the start.

seal-c06f15a7
Checked: house rules

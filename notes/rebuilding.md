# Rebuilding

## What a rebuild is

A rebuild makes something again from its sources and instructions.
The result replaces the old one instead of being patched in place.
It can be a program, a container image, a search index or a server.
A program is rebuilt by compiling and packaging its source code.
A container image is rebuilt by running its build file again.
A search index is rebuilt by reading the stored data once more.
A server is rebuilt by installing it again from a known setup.
A clean rebuild throws away earlier output before it starts.
An incremental rebuild remakes only the parts that changed.
A restart is not a rebuild: it runs the same thing again.

## When it happens

A rebuild follows a change to the source code.
It is needed when a library or other dependency is updated.
A security fix in a base image calls for a new image.
A new compiler or runtime version can require one.
Changed build settings take effect only after a rebuild.
Damaged or inconsistent output is replaced by rebuilding it.
An index may be rebuilt when its format changes.
A server that has drifted from its setup may be rebuilt.
Some teams rebuild on a schedule to pick up updates.
Build systems often start one automatically after a change.

## What is kept

The source code stays as it was.
Build files and configuration kept in version control remain.
The version history is not touched.
Data stored outside the thing being rebuilt stays.
A database on a separate volume survives a new container.
The records an index is built from are left in place.
Backups kept elsewhere remain available.
Secrets held in a separate store can be used again.
Download caches may be kept to make the next build faster.
Earlier releases that were saved can still be run.

## What is lost

Old build output is replaced or deleted.
Manual changes made inside a running container disappear.
Edits to generated files are overwritten.
Software installed by hand on a rebuilt server is gone.
Settings that were never written down are not restored.
Files saved on the rebuilt disk are erased if not copied first.
Logs kept only inside the old container are removed with it.
A clean rebuild also empties the build cache it was told to clear.
Unpinned dependencies may resolve to different versions.
So the new result can behave differently from the old one.

seal-31dbba5d
Checked: house rules

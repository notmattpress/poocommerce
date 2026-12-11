# PooCommerce Analytics package

Jetpack also bundles this package, so this code runs on stores whose PooCommerce is older than trunk. Tracking starts only on PooCommerce 7.5+ (see the README), but some code runs on any version and needs its own guards for Core behavior: `src/actions.php`, the hooks `should_track_store()` registers before its version check, and `Proxy_Speed_Module`, which runs before PooCommerce loads.

- Before relying on a Core behavior (order saves, HPOS sync, hooks, data store methods), find the release it first shipped in. If that release is newer than the oldest PooCommerce this package supports, don't rely on it, or guard it.
- When a change depends on Core behavior, test it on an older PooCommerce release, not only on trunk.

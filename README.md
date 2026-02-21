# weave-observer-ui

**Layer:** observer-ui  
**Scope:** Visualization of runtime state, ache metrics, replay proofs, and bench summaries.  
**Non-scope:** No routing, no control mutation, no governance logic, no folding.

This repo renders state.  
It does not define or mutate state.

## Hard boundaries

weave-observer-ui MUST NOT:

- alter control parameters
- inject telemetry into control
- mutate commit records
- influence routing decisions

weave-observer-ui MUST:

- treat APIs as read-only
- render deterministic proofs when available
- tolerate missing endpoints gracefully

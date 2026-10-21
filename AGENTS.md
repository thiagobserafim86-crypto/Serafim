# Regras do projeto (decisões de arquitetura)

- Todas as datas/horas digitadas são horário de São Paulo; converta com `paraTimestamp` e exiba com `toLocalInput`/`formatDateTime`/`diaSP` (`src/lib/rotas.ts`). Nunca grave strings sem fuso em colunas timestamptz.
- Updates de rota usam `.select("id")` e tratam 0 linhas como falha (RLS/rota excluída). O editor completo envia apenas os campos alterados.


- Keep intermediate base removal in the shared `bases-percurso` helper, shifting names and planned/actual dates together while preserving manually entered route labels; both creation and master editing use it to prevent mismatched stops.
- Render only active intermediate base rows with an add control, retaining B0 and Base Final when the last intermediate is removed; this keeps the displayed itinerary consistent with saved route data.
- Archive removed routes with a required reason and timestamp rather than deleting rows; only master users may archive, operational views exclude archived routes, and the dashboard shows a count with on-demand details and reasons without including them in deadline statistics.
- Store optional exclusion email screenshots in the private `comprovantes-exclusao` bucket, upload before archiving, and expose them only through short-lived signed URLs to authenticated dashboard users.
- Group calendar itineraries by final base and keep each route on one fixed horizontal swimlane across the week; place B0–B4–Base Final on their own actual date (or planned date if pending), merge same-day stops, and flag missing actual dates only through today, preserving traceability from origin to final base.
- Present the calendar as structured horizontal lanes with a charcoal operations sidebar, orange emphasis, the same primary typeface as Pendências, and compact sticky route/day headers; this keeps dense weekly tracking scannable and visually consistent.
- Include tracked final bases in calendar filters when they appear at any B0–B4 stop, while grouping the route lane under its actual final destination; intermediate hubs must be able to follow their unload dates.
- Limit global base filter choices to route destinations and tracked final bases present in the itinerary, retaining any-stop matching; this hides ordinary intermediate hubs without removing final-base unloading visibility.
- Open route editing from calendar lanes according to existing role/base permissions, and keep the vehicle-control table read-only; this gives teams one clear place to update completion dates.
- Guard corrections to already-late actual timestamps in a database trigger using the authenticated role, while allowing the initial entry by permitted teams; UI restrictions alone can be bypassed.
- Compute calendar lateness per stop with the same operational tolerances and show red only on the affected completed stop; this preserves the meaning of the other stop colors.
- Group missing route fields by operational category and use category-qualified editor keys; a route may have pending fields in several categories without opening duplicate editors.
- Keep period aggregation in the shared indicators helper, using route start dates and ISO week-years; DashboardPrazos owns one multi-select period filter for all metrics, charts and archived-route consultation, while StatusEtapas receives the same controlled selection and excludes archived routes from deadline statistics.
- Calculate stage punctuality as on-time divided by completed evaluations, excluding pending stages; the adjustable target compares performance without changing operational deadline rules.
- Store contract amounts as nullable decimal values with database-enforced nonnegative values and master-only corrections; existing routes remain compatible and base teams cannot change financial data.
- Keep editor field components at module scope to preserve input identity across updates, and use the shared CampoValor for currency entry with an unformatted editing draft and canonical decimal form value; this preserves focus and caret while keeping persistence numeric.
- Keep hub-responsible mapping in the shared responsaveis helper; the panel owns one responsible filter applied to every operational tab, rendered above the Status por etapa cards on the dashboard and at the top of the other tabs.

# FirstStay design system: The Front Desk

Every card is something a guest could be handed at check-in. See everything live at `/design-system`
(never indexed, not in the sitemap). Components: `components/ds`. Shapes: `app/ds.css`. Tokens: `app/globals.css`.

```tsx
import { HomeCard, KeyRack, Button } from "@/components/ds";
```

## Three habits

1. **Two fine lines.** The logo's double line frames cards, underlines a focused field and closes a bill. Never one heavy border.
2. **Bitten corners.** Corners curve inwards (`.notch`, size with `--n`). No rounded corners; ovals belong to the drawings and the keys.
3. **One thing gets out.** Exactly one part of a component crosses its edge, and that part is what moves.

## Colour

| Token | Hex | For | Text on it |
|---|---|---|---|
| `timeless` | #EAE5DC | The page | Velvet, Leather, Palm 700 |
| `ivory` | #F4F0E9 | Paper on the page | Velvet, Leather, Palm 700 |
| `palm-700` | #5A604C | Panels, icons, second button | Timeless |
| `velvet` | #42121E | Keys, headings, book button | Timeless |
| `leather` | #5E504B | Body text | Timeless |

Brand Palm #7B826C is for drawings and lines only: cream text on it is too faint. No other colours, no black, no dark theme.

## Which component

| Need | Use |
|---|---|
| Homes in a list | `HomeCard`, or `Ticket` for wide rows |
| Homes that scroll sideways | `Rail` of `TagCard`s |
| Compare homes in place | `Folders` |
| One home, featured | `DoorHanger` (`tone`: velvet, palm, ivory) |
| Choose between homes | `KeyRack` |
| A neighbourhood | `PlaceLabel`, `PlaceStamp`, `Matchbox`, or `Postcard` when there is more to say |
| Price before booking | `Bill` |
| Arrival details | `KeySleeve` |
| Confirmation, newsletter | `Envelope` |
| Booking to arrival, in order | `KeyRoute` |
| A review | `GuestLetter`, or `ScoreNote` with the score |
| Two reviews together | `GuestBook` |
| What a home offers | `MenuCard` to read, `AmenityTile` to scan |
| Contact | `CallingCard` |
| A promise or service | `ServiceCard` |
| Opening, big moment | `Spread`, or `Screen` with two photos |
| Closing call to book | `Invitation` |
| Set of photos | `Mantel`, or `Tabletop` with captions |
| Photo with a point | `Overlap` |
| List of five or more | `Register` |
| All the homes in a small block | `StampSheet` |
| All prices at once | `TariffBoard` |
| Booking form | `BookingSlip` |
| Dates, confirmed | `StayDates` |
| Where the homes are | `AreaMap` (pins from real coordinates) |
| A home's best photos | `GalleryWall` |
| Terms for owners | `Agreement` |
| On to the next home | `NextHome` |
| Loading, nothing found | `LoadingCard`, `EmptyState` |
| Footer | `Directory` |
| Show several homes playfully | `KeyWall`, or `KeyTicket` hung along a long key (home page) |
| A guest review | `ReviewTicket`, two at most, staggered |
| Booking progress | `KeyCutter` (three steps) |
| Booking confirmed | `KeyFolder`, `KeyBunch` |
| One number, hung up | `CapsuleFob` |
| Section break | `KeyRule`, twice a page at most |
| Lining and backgrounds | `KeyPaper` |
| Ornament from the logo | `LogoKey`, `LogoPart` |
| Hanging tags (`KeyTag`, `CapsuleFob`, `TagCard`) | One per page at most. Reach for a key or a ticket first |
| New card shape | `Paper` + `Vignette` or `KeyTag` |

Controls: `Button`, `BracketLink`, `Field`, `TagChoice`, `Check`, `Stepper`, `Pager`, `Question`, `Notice`.

## Rules

- Keys are traced from `assets/logo/FirstStay-Logo.pdf` (`components/ds/logo-paths.ts`). Use parts as ornament; never recombine them into a new logo. The logo itself is `Monogram` or `Lockup`.
- `LogoKey` in two colours goes on light paper only. On Velvet or Palm use `tone="light"`.
- One card per job on a page. Pick `HomeCard` or `Ticket` or `TagCard`, not all three.
- The Burj drawing is the Burj Al Arab. Never use it to stand for Downtown.
- One red button per view. Second action is Palm or outline; the quiet one is a `BracketLink`.
- Alternate coloured and cream layouts; never the same layout twice in a row.
- Coloured paper only takes the armchair, palm and burj drawings: green ink vanishes on green and red.
- `Bill` shows nights × nightly rate only. Taxes and fees come from the booking engine.
- Put `on-dark` on any new coloured panel so links and focus rings switch to cream.

// Who an expense row means, and how the page names them (port of the app's
// lib/utils/person_labels.dart `personLabelsById` and
// lib/utils/travel_utils.dart `_PersonKeyResolver` / `PersonLabels`, T48 B3,
// T59 F2, T66). The settlement and the view both use this one module, so the
// balances, the debt lines and the expense rows cannot disagree (invariant 7).
//
// Label order: the app numbers people by creation time (ms), then id. The
// guest document carries no creation time; guest_get_trip sends the
// participants in that order (since migration 20261220125000: created_at to
// the millisecond, then id; before it: created_at, then id), so the list
// order is the label order here.
import type { GuestParticipant } from './types.ts'

/**
 * Dart's `String.trim()`: JavaScript's trim() plus U+0085 (NEL), which
 * JavaScript does not count as white space.
 */
export function dartTrim(text: string): string {
  return text.replace(/^[\s\u0085]+|[\s\u0085]+$/g, '')
}

/**
 * The key two names are compared by (the app's `personNameKey`, T54):
 * trimmed, composed (NFC) and lower case. U+0130 "İ" becomes "I" first, as
 * Dart lowers it to a plain "i" (the server's `person_name_key` does the
 * same). NFC composes more scripts than the app's Latin/Cyrillic table:
 * names in other scripts typed in decomposed form may group differently
 * (accepted, T66 site contract).
 */
export function personNameKey(name: string): string {
  return dartTrim(name).replace(/\u0130/g, 'I').normalize('NFC').toLowerCase()
}

/** Text that starts with a letter or digit, in any script. */
const startsWithLetterOrDigit = /^[\p{L}\p{N}]/u

/**
 * Whether [name] extends [base] (the app's `isExtendedPersonName`, T79): by
 * name key, it starts with [base] and the next character is not a letter or
 * digit ("Ana B", "Ana (2)", "Ana-Marija" and "Ana P." extend "Ana";
 * "Anastasia" and "Ana" do not). That is how the duplicate-name advice
 * renames one of two twins (T66), so a row that stores [base] next to the id
 * of a participant now called [name] most likely stores their former name.
 */
export function isExtendedPersonName(name: string, base: string): boolean {
  const baseKey = personNameKey(base)
  const nameKey = personNameKey(name)
  if (baseKey === '' || nameKey.length <= baseKey.length) return false
  return nameKey.startsWith(baseKey) && !startsWithLetterOrDigit.test(nameKey.slice(baseKey.length))
}

/** A participant's balance key: the id, else the name. */
function keyOfParticipant(person: GuestParticipant): string {
  return person.id === '' ? person.name : person.id
}

/** Current participants with a name, in label order (list order). */
function named(participants: readonly GuestParticipant[]): GuestParticipant[] {
  return participants.filter((person) => dartTrim(person.name) !== '')
}

/**
 * Display labels by participant key (the app's `personLabelsById`): in each
 * group of equal name keys, the first keeps the trimmed name and the others
 * get "{name} ({n})", n = 2, 3, …; n goes up while the label is another
 * participant's name or an earlier label. Display only: rows and payloads
 * keep the real names and ids.
 */
export function personLabels(participants: readonly GuestParticipant[]): Map<string, string> {
  const people = named(participants)
  const taken = new Set(people.map((person) => personNameKey(person.name)))
  const groupSize = new Map<string, number>()
  const labels = new Map<string, string>()
  for (const person of people) {
    const group = personNameKey(person.name)
    const position = (groupSize.get(group) ?? 0) + 1
    groupSize.set(group, position)
    const base = dartTrim(person.name)
    if (position === 1) {
      labels.set(keyOfParticipant(person), base)
      continue
    }
    let n = position
    while (taken.has(personNameKey(`${base} (${n})`))) n++
    const label = `${base} (${n})`
    taken.add(personNameKey(label))
    labels.set(keyOfParticipant(person), label)
  }
  return labels
}

/**
 * The name keys a label for someone who is not a current participant must
 * not take (the app's `takenPersonNameKeys`, T123): every current
 * participant's name and label ([labels], from [personLabels]).
 */
export function takenPersonNameKeys(
  participants: readonly GuestParticipant[],
  labels: ReadonlyMap<string, string>,
): Set<string> {
  return new Set([
    ...named(participants).map((person) => personNameKey(person.name)),
    ...[...labels.values()].map(personNameKey),
  ])
}

/**
 * The label of a person who is not a current participant (a removed person,
 * the app's `freePersonLabel`, T123), stored as [name]: [name] itself when its
 * name key is not in [taken], else "{name} ({n})" with the first free n from
 * 2 ("Ana (2) (2)"), so a label never equals another person's name or label.
 * [taken] is not changed.
 */
export function freePersonLabel(name: string, taken: ReadonlySet<string>): string {
  if (!taken.has(personNameKey(name))) return name
  const base = dartTrim(name)
  let n = 2
  while (taken.has(personNameKey(`${base} (${n})`))) n++
  return `${base} (${n})`
}

/**
 * [participants] in the order lists of people show them (the app's
 * `inPersonListOrder`, T79): by name key, compared by UTF-16 code unit as
 * Dart's `compareTo` does, and people with the same name in label order
 * ("Ana" before "Ana (2)"). The list order is the label order here, and the
 * sort is stable.
 */
export function inPersonListOrder<T extends Pick<GuestParticipant, 'name'>>(participants: readonly T[]): T[] {
  const keyed = participants.map((person) => ({ person, key: personNameKey(person.name) }))
  keyed.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0))
  return keyed.map(({ person }) => person)
}

/**
 * Maps the people named on an expense row to balance keys (the app's
 * `_PersonKeyResolver`). The expense list shows the row's names, so the
 * names decide: a stored id of a current participant is ignored only when
 * the row's name belongs to a different current participant (a stale id),
 * unless the id's person is now called something that extends the row's
 * name (a renamed twin, T79).
 * Names match a participant's name, then a display name (G2, which guest rows
 * store), then either without the spaces around it ("Leo" for "Leo ", app
 * T167). A name several people have resolves to the first in label order.
 */
export interface KeyResolver {
  /** Keys of the current participants, in label order. */
  participantKeys: string[]
  /** The key of a person stored as [name] next to the optional [id]. */
  keyOf(name: string, id: string | null | undefined): string
  /**
   * Keys of a row's [names], using [ids] entry by entry when both lists have
   * the same length; [ids] alone when the row has no names. A key that comes
   * out more than once is spread over the people sharing its name (see
   * `spreadRepeatedKeys`).
   */
  keysOf(names: readonly string[], ids: readonly (string | null)[]): string[]
}

export function keyResolver(participants: readonly GuestParticipant[]): KeyResolver {
  // The app's resolver skips only empty names (labels skip blank ones).
  const people = participants.filter((person) => person.name !== '')
  const keyByName = new Map<string, string>()
  const keyByAlias = new Map<string, string>()
  const namesById = new Map<string, Set<string>>()
  for (const person of people) {
    const key = keyOfParticipant(person)
    if (!keyByName.has(person.name)) keyByName.set(person.name, key)
    const display = person.display_name ?? ''
    const names = new Set([person.name, ...(display === '' ? [] : [display])])
    if (person.id !== '') namesById.set(person.id, names)
    for (const alias of names) if (!keyByAlias.has(alias)) keyByAlias.set(alias, key)
  }
  const keyByTrimmedName = new Map<string, string>()
  for (const [name, key] of [...keyByName, ...keyByAlias]) {
    const trimmed = dartTrim(name)
    if (trimmed !== '' && !keyByTrimmedName.has(trimmed)) keyByTrimmedName.set(trimmed, key)
  }
  const participantKeys = people.map(keyOfParticipant)
  const nameKeyOf = new Map(people.map((person) => [keyOfParticipant(person), personNameKey(person.name)]))

  // A name nobody has now (a removed person) is its own key.
  const resolveName = (name: string) =>
    keyByName.get(name) ?? keyByAlias.get(name) ?? keyByTrimmedName.get(dartTrim(name)) ?? name
  // Exactly: a name that only matches without its spaces never overrules an id.
  const isKnown = (name: string) => keyByAlias.has(name) || namesById.has(name)

  const keyOf = (name: string, id: string | null | undefined): string => {
    if (id === null || id === undefined || id === '') return dartTrim(name) === '' ? '' : resolveName(name)
    const idNames = namesById.get(id)
    if (idNames === undefined) {
      // Not a current participant's id (a removed person): keyed by the
      // stored name, as in the app (T158), so a person removed, restored
      // with a new id (app T117) and removed again is one person. A current
      // participant's name moves the row to them; no name keeps the id.
      return dartTrim(name) === '' ? id : resolveName(name)
    }
    // The id, unless the name belongs to a different current participant
    // (a stale id, T48 B3), is not one of the id's person's names by name key
    // ("Ana" for "Ana ", T84) and is not a former name of that person: one
    // their name extends ("Ana" for "Ana B": a twin renamed on another phone
    // after the row was recorded, T79).
    const nameKey = personNameKey(name)
    const keepsId =
      !isKnown(name) || [...idNames].some((own) => personNameKey(own) === nameKey || isExtendedPersonName(own, name))
    return keepsId ? id : resolveName(name)
  }

  /**
   * [keys] with the keys that occur more than once spread over the current
   * participants sharing their name key, one name-key group at a time (the
   * app's `_spreadRepeatedKeys`, T66, T120 item 3). In a group, the positions
   * holding one of its repeated keys need as many candidates (the group's
   * people not named once elsewhere in the row, in label order). With enough
   * of them, the people the positions get are the repeated keys themselves
   * plus the first other candidates, given to the positions in label order:
   * nobody an entry is read as drops out, and two repeated keys of one group
   * never share a candidate. With too few candidates the keys stay (the
   * settlement counts such a person once). An old row without ids that names
   * "Ana" twice with two Anas in the trip charges both; guest_get_trip
   * resolves such names to the first Ana's id twice, which is why the spread
   * applies to paired ids here too.
   */
  const spreadRepeatedKeys = (keys: string[]): string[] => {
    const counts = new Map<string, number>()
    for (const key of keys) counts.set(key, (counts.get(key) ?? 0) + 1)
    if ([...counts.values()].every((count) => count === 1)) return keys
    const single = new Set([...counts].filter(([, count]) => count === 1).map(([key]) => key))
    const repeatedByGroup = new Map<string, Set<string>>()
    for (const [key, count] of counts) {
      const nameKey = nameKeyOf.get(key)
      if (count < 2 || nameKey === undefined) continue
      const group = repeatedByGroup.get(nameKey) ?? new Set<string>()
      group.add(key)
      repeatedByGroup.set(nameKey, group)
    }
    const result = [...keys]
    for (const [nameKey, repeated] of repeatedByGroup) {
      const positions = keys.flatMap((key, i) => (repeated.has(key) ? [i] : []))
      const candidates = participantKeys.filter((key) => nameKeyOf.get(key) === nameKey && !single.has(key))
      if (candidates.length < positions.length) continue
      const others = candidates.filter((key) => !repeated.has(key)).slice(0, positions.length - repeated.size)
      const chosen = new Set([...repeated, ...others])
      const people = candidates.filter((key) => chosen.has(key))
      positions.forEach((position, j) => {
        result[position] = people[j]
      })
    }
    return result
  }

  return {
    participantKeys,
    keyOf,
    keysOf(names, ids) {
      if (names.length === 0) return ids.map((id) => id ?? '')
      const paired = names.length === ids.length
      return spreadRepeatedKeys(names.map((name, i) => keyOf(name, paired ? ids[i] : undefined)))
    },
  }
}

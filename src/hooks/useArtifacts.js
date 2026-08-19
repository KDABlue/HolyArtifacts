import { useState, useEffect, useCallback } from 'react'
import { DEFAULT_ARTIFACTS } from '../lib/artifacts.js'

const KEY = 'holy-artifacts:v1'

function clone(a) {
  return { ...a, v: { ...a.v } }
}

function seed() {
  return DEFAULT_ARTIFACTS.map(clone)
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return seed()
    const parsed = JSON.parse(raw)
    if (parsed && Array.isArray(parsed.artifacts) && parsed.artifacts.length) {
      return parsed.artifacts
    }
  } catch (e) {
    /* corrupt or unavailable storage -- fall through to defaults */
  }
  return seed()
}

function uid() {
  return 'user-' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4)
}

// Owns the artifact list and mirrors it to localStorage so additions and
// deletions survive a refresh. `reset` restores the original 30.
export function useArtifacts() {
  const [artifacts, setArtifacts] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ version: 1, artifacts }))
    } catch (e) {
      /* storage full or blocked -- state still lives in memory */
    }
  }, [artifacts])

  const add = useCallback((a) => {
    const item = { ...a, id: a.id || uid(), v: { ...a.v } }
    setArtifacts((list) => [item, ...list])
    return item.id
  }, [])

  const remove = useCallback((id) => {
    setArtifacts((list) => list.filter((a) => a.id !== id))
  }, [])

  const reset = useCallback(() => {
    setArtifacts(seed())
  }, [])

  return { artifacts, add, remove, reset }
}

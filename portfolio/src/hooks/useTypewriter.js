import { useEffect, useState } from 'react'

export default function useTypewriter(lines, { speed = 35, lineDelay = 400, startDelay = 300 } = {}) {
  const [output, setOutput] = useState([])
  const [done, setDone] = useState(false)

  useEffect(() => {
    let cancelled = false
    let timeouts = []

    const run = async () => {
      await wait(startDelay)
      for (let i = 0; i < lines.length; i++) {
        if (cancelled) return
        const line = lines[i]
        for (let c = 1; c <= line.length; c++) {
          if (cancelled) return
          await wait(speed)
          setOutput((prev) => {
            const next = [...prev]
            next[i] = line.slice(0, c)
            return next
          })
        }
        await wait(lineDelay)
      }
      if (!cancelled) setDone(true)
    }

    const wait = (ms) =>
      new Promise((resolve) => {
        const t = setTimeout(resolve, ms)
        timeouts.push(t)
      })

    run()
    return () => {
      cancelled = true
      timeouts.forEach(clearTimeout)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { output, done }
}

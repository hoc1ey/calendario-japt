import { useEffect, useState } from 'react'
import { GIFT_24_UNLOCK_AT } from '../data/giftTwentyFour'

export function useGift24Unlock() {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timeUntilUnlock = GIFT_24_UNLOCK_AT.getTime() - now

    if (timeUntilUnlock <= 0) {
      return
    }

    const timeout = window.setTimeout(
      () => setNow(Date.now()),
      Math.min(timeUntilUnlock, 1_000),
    )

    return () => window.clearTimeout(timeout)
  }, [now])

  return {
    now,
    isDateReached: now >= GIFT_24_UNLOCK_AT.getTime(),
  }
}

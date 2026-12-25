import { Button, Flex, Text } from '@chakra-ui/react'
import { toast } from 'react-hot-toast'
import { registerSW } from 'virtual:pwa-register'

const UPDATE_CHECK_INTERVAL_IN_MS = 60 * 60 * 1000

export default function registerServiceWorker(): void {
  const updateApp = registerSW({
    onNeedRefresh() {
      toast(
        <Flex align='center' gap={3}>
          <Text>Nova versão disponível</Text>
          <Button
            size='sm'
            colorScheme='blue'
            onClick={() => {
              void updateApp()
            }}
          >
            Atualizar
          </Button>
        </Flex>,
        { id: 'app-update', duration: Infinity },
      )
    },
    onRegisteredSW(_url, registration) {
      if (!registration) return
      // An installed app can stay open for days without a navigation to trigger the check.
      setInterval(() => {
        registration.update().catch(() => {}) // offline: try again on the next interval
      }, UPDATE_CHECK_INTERVAL_IN_MS)
    },
  })
}

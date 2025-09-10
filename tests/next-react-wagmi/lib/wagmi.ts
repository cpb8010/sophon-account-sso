import { createConfig, http } from 'wagmi';
import { sophonTestnet } from 'wagmi/chains';

export const wagmiConfig = createConfig({
  chains: [{ ...sophonTestnet, rpcUrls: { default: { http: ['http://localhost:8011'] } } }],
  transports: {
    [sophonTestnet.id]: http(),
  },
  ssr: true,
});

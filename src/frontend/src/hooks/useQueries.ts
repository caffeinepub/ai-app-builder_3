import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGreeting() {
  const { actor, isFetching } = useActor();

  return useQuery<string>({
    queryKey: ['greeting'],
    queryFn: async () => {
      if (!actor) return '';
      return actor.greet();
    },
    enabled: !!actor && !isFetching,
  });
}

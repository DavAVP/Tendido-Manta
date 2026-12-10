import { useAppContext } from '../../src/presentation/context/AppContext';
import { ReportsScreen } from '../../src/presentation/screens/reports/ReportsScreen';

export default function HomeTab() {
  const { repository, session, client } = useAppContext();
  return <ReportsScreen repository={repository} session={session} client={client} />;
}

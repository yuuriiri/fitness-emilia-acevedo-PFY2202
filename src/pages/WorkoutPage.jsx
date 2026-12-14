import { useParams } from 'react-router-dom';
import WorkoutDetail from '../components/WorkoutDetail';

export default function WorkoutPage() {
  const { id } = useParams();
  return <WorkoutDetail id={id} />;
}
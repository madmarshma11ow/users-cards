import './App.css';
import { UserProfile } from './UserProfile';
import { peoples } from './data';

function App() {
  return (
    <div className='profiles'>
      {peoples.map((p) => (
        <div className='user' key={p.id}>
          <UserProfile user={p} />
        </div>
      ))}
    </div>
  );
}

export default App;

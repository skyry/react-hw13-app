import UseMemo from './components/UseMemo';
import UseCallback from './components/UseCallback';
import ReactMemo from './components/ReactMemo';
import './index.css';

const App = () => {
  return (
    <div className="container">
      <h1>HW13: React Memoization</h1>
      <div style={{ marginBottom: '30px' }}>
        <UseMemo />
      </div>
      
      <div style={{ marginBottom: '30px' }}>
        <UseCallback />
      </div>
      
      <div style={{ marginBottom: '30px' }}>
        <ReactMemo />
      </div>
    </div>
  );
};

export default App;
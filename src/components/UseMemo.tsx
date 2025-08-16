import React, {useState, useMemo} from 'react';

const hardCalculation = (num: number) => {
  console.log('Виконується важке обчислення...');
  let result = 0;
  for (let i = 0; i < 100000; i++) {
    result += i * num;
  }
  return result;
};

const UseMemo: React.FC = () => {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState('');
  const [otherValue, setOtherValue] = useState(5);

  console.log('🔄 Компонент рендериться...');

  const memoizedValue = useMemo(() => {
    console.log('🟢 З застосуванням useMemo: виконується важке обчислення для count =', count);
    return hardCalculation(count);
  }, [count]);

  console.log('🔴 Без застосування useMemo: виконується обчислення для count 2 =', otherValue);
  const normalValue = hardCalculation(otherValue);

  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #007bff', 
      borderRadius: '8px',
      backgroundColor: '#f8f9fa'
    }}>
      <h2>1. useMemo</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <p><strong>Count (useMemo):</strong> {count}</p>
        <p><strong>Count 2 (без useMemo):</strong> {otherValue}</p>
        <p><strong>Input:</strong> {input}</p>
      </div>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <div style={{ 
          flex: 1, 
          padding: '15px', 
          backgroundColor: '#e6ffe6', 
          borderRadius: '5px',
          border: '1px solid #4caf50'
        }}>
          <h4>З застосуванням useMemo</h4>
          <p>Count: {count}</p>
          <p>Результат: {memoizedValue}</p>
          <small>Обчислюється тільки при зміні count</small>
        </div>
        
        <div style={{ 
          flex: 1, 
          padding: '15px', 
          backgroundColor: '#ffe6e6', 
          borderRadius: '5px',
          border: '1px solid #f44336'
        }}>
          <h4>Без застосування useMemo</h4>
          <p>Count 2: {otherValue}</p>
          <p>Результат: {normalValue}</p>
          <small>Обчислюється при кожному рендері</small>
        </div>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <button onClick={() => {
          setCount(count + 1);
          setOtherValue(otherValue + 1);
        }} style={{ marginRight: '10px' }}>
          Збільшити Count (з useMemo)
        </button>
        <button onClick={() => setOtherValue(otherValue + 1)} style={{ marginRight: '10px' }}>
          Збільшити Count 2 (тільки без useMemo)
        </button>
        <button onClick={() => setInput(input + 'a')}>
          Змінити Input (без useMemo)
        </button>
      </div>

      <div style={{ 
        padding: '10px', 
        backgroundColor: '#fff3cd', 
        borderRadius: '5px',
        fontSize: '14px'
      }}>
        <strong>💡 Пояснення:</strong>
        <ul style={{ margin: '5px 0', paddingLeft: '20px' }}>
          <li>🟢 З застосуванням useMemo: обчислення виконується тільки при зміні count</li>
          <li>🔴 Без застосування useMemo: обчислення виконується при кожному рендері компонента</li>
          <li>Натисніть "Збільшити Count" → змінює обидва значення, але обчислення різні</li>
          <li>Натисніть "Збільшити Count 2" → тільки без застосування useMemo</li>
          <li>Натисніть "Змінити Input" → тільки без застосування useMemo</li>
          <li>Дивіться консоль для детального логування</li>
        </ul>
      </div>
    </div>
  );
};

export default UseMemo;
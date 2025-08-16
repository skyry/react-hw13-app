import React, {useState, useCallback, memo, useEffect, useRef} from 'react';

const ChildWithoutMemo: React.FC<{ onClick: () => void; title: string }> = ({ onClick, title }) => {
  console.log(`🔴 ${title} рендерить без memo`);
  return (
    <div style={{ 
      padding: '15px', 
      backgroundColor: '#ffe6e6', 
      borderRadius: '5px',
      margin: '5px 0'
    }}>
      <h4>{title}</h4>
      <button onClick={onClick}>Натисни мене</button>
      <small style={{ display: 'block', marginTop: '5px' }}>
        Рендериться при кожній зміні батьківського компонента
      </small>
    </div>
  );
};

const ChildWithMemo: React.FC<{ onClick: () => void; title: string }> = memo(({ onClick, title }) => {
  console.log(`🟢 ${title} рендерить з memo`);
  return (
    <div style={{ 
      padding: '15px', 
      backgroundColor: '#e6ffe6', 
      borderRadius: '5px',
      margin: '5px 0'
    }}>
      <h4>{title}</h4>
      <button onClick={onClick}>Натисни мене</button>
      <small style={{ display: 'block', marginTop: '5px' }}>
        Рендериться тільки при зміні пропсів
      </small>
    </div>
  );
});

ChildWithMemo.displayName = 'ChildWithMemo';

const UseCallback: React.FC = () => {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState(0);

  console.log('🔄 UseCallback компонент рендериться...');

  const handleClickNormal = () => {
    console.log('Викликана звичайна функція без useCallback');
    setCount(prev => prev + 1);
  };

  const handleClickMemoized = useCallback(() => {
    console.log('Викликана мемоізована функція з useCallback');
    setCount(prev => prev + 1);
  }, []);

  const handleClickWithDependency = useCallback(() => {
    console.log('Викликана функція з залежністю, otherState =', otherState);
    setCount(prev => prev + otherState);
  }, [otherState]);

  const prevFunctionRef = useRef(handleClickWithDependency);
  useEffect(() => {
    if (prevFunctionRef.current !== handleClickWithDependency) {
      console.log('🟡 Функція з залежністю перестворена! otherState =', otherState);
      prevFunctionRef.current = handleClickWithDependency;
    }
  }, [handleClickWithDependency, otherState]);

  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #28a745', 
      borderRadius: '8px',
      backgroundColor: '#f8f9fa'
    }}>
      <h2>2. useCallback</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <p><strong>Count:</strong> {count}</p>
        <p><strong>Other State:</strong> {otherState}</p>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setOtherState(otherState + 1)} style={{ marginRight: '10px' }}>Змінити Other State</button>
        <button onClick={() => setCount(count + 10)}>Додати 10 до Count</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
        <ChildWithoutMemo 
          onClick={handleClickNormal} 
          title="Без useCallback" 
        />
        
        <ChildWithMemo 
          onClick={handleClickMemoized} 
          title="З useCallback (без залежностей)" 
        />
        
        <ChildWithMemo 
          onClick={handleClickWithDependency} 
          title="З useCallback (з залежністю)" 
        />
      </div>

      <div style={{ 
        padding: '10px', 
        backgroundColor: '#fff3cd', 
        borderRadius: '5px',
        fontSize: '14px',
        marginTop: '15px'
      }}>
        <strong>💡 Пояснення:</strong>
        <ul style={{ margin: '5px 0', paddingLeft: '20px' }}>
          <li>🔴 Без useCallback: функція створюється заново → компонент ререндериться</li>
          <li>🟢 З useCallback: функція мемоізована → компонент не ререндериться</li>
          <li>🟡 З залежністю: функція пересоздається при зміні Other State → компонент ререндериться</li>
          <li>Натисніть "Змінити Other State" - третій компонент отримає нову функцію!</li>
          <li>Натисніть "Додати 10 до Count" - тільки червоний ререндериться</li>
        </ul>
      </div>
    </div>
  );
};

export default UseCallback;
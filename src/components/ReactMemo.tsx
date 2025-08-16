import React, {memo, useState} from 'react';

interface ComponentProps {
  value: number;
  title: string;
  localState?: number;
}

const NormalComponent: React.FC<ComponentProps> = ({ value, title, localState }) => {
  console.log(`🔴 ${title} рендерить без memo`);
  
  return (
    <div style={{ padding: '15px', backgroundColor: '#ffe6e6', borderRadius: '5px', margin: '5px' }}>
      <h4>{title}</h4>
      <p>Count: {value}</p>
      {localState !== undefined && <p>Local State: {localState}</p>}
      <small>Цей компонент рендериться при кожній зміні батьківського компонента</small>
    </div>
  );
};

const MemoizedComponent: React.FC<ComponentProps> = memo(({ value, title }) => {
  console.log(`🟢 ${title} рендерить з React.memo`);
  
  return (
    <div style={{ padding: '15px', backgroundColor: '#e6ffe6', borderRadius: '5px', margin: '5px' }}>
      <h4>{title}</h4>
      <p>Значення: {value}</p>
      <small>Цей компонент рендериться тільки при зміні пропсів</small>
    </div>
  );
});

MemoizedComponent.displayName = 'MemoizedComponent';

const CustomMemoComponent: React.FC<ComponentProps> = memo(({ value, title }) => {
  console.log(`🟡 ${title} рендерить кастомне порівняння, value: ${value}`);
  
  return (
    <div style={{ padding: '15px', backgroundColor: '#fff3e6', borderRadius: '5px', margin: '5px' }}>
      <h4>{title}</h4>
      <p>Значення: {value}</p>
      <small>Рендериться тільки коли значення парне</small>
    </div>
  );
}, (prevProps, nextProps) => {
  console.log('🟡 CustomMemo порівняння викликана');
  
  const propsEqual = Object.keys(prevProps).length === Object.keys(nextProps).length &&
    Object.keys(prevProps).every(key => prevProps[key] === nextProps[key]);
  
  if (propsEqual) {
    console.log(`🟡 CustomMemo: пропси ідентичні, shouldNotUpdate=true`);
    return true;
  }
  
  const shouldNotUpdate = nextProps.value % 2 !== 0;
  console.log(`🟡 CustomMemo: prev=${prevProps.value}, next=${nextProps.value}, shouldNotUpdate=${shouldNotUpdate}`);
  return shouldNotUpdate;
});

CustomMemoComponent.displayName = 'CustomMemoComponent';

const ReactMemo: React.FC = () => {
  const [count, setCount] = useState(0);
  const [localState, setLocalState] = useState(0);

  return (
    <div style={{ 
      padding: '20px', 
      border: '2px solid #dc3545', 
      borderRadius: '8px',
      backgroundColor: '#f8f9fa'
    }}>
      <h2>3. React.memo</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <p><strong>Count (передається дітям):</strong> {count}</p>
        <p><strong>Local State (тільки для батьківського компонента):</strong> {localState}</p>
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setCount(count + 1)} style={{ marginRight: '10px' }}>
          Змінити Count (впливає на дітей)
        </button>
        <button onClick={() => setLocalState(localState + 1)}>
          Змінити Local State (не впливає на memo дітей)
        </button>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
        <NormalComponent 
          value={count} 
          title="Звичайний компонент"
          localState={localState}
        />
        <MemoizedComponent 
          value={count} 
          title="Мемоізований компонент" 
        />
        <CustomMemoComponent 
          value={count} 
          title="Кастомне memo" 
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
          <li>🔴 Звичайний компонент рендериться при кожній зміні батьківського компонента</li>
          <li>🟢 Мемоізований компонент рендериться тільки при зміні пропсів</li>
          <li>🟡 Кастомне memo рендериться тільки коли count парне</li>
          <li>Натисніть "Змінити Local State" - тільки звичайний компонент перерендериться</li>
        </ul>
      </div>
    </div>
  );
};

export default ReactMemo;
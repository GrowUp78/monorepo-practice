import React from 'react';

interface Props {
  onAdd: (value: string) => void;
}

const TodoInput: React.FC<Props> = ({ onAdd }) => {


  const [value, setValue] = React.useState<string>('');

  const handleAdd = () => {
    if (!value.trim()) {
      return;
    }
    onAdd(value.trim());

    setValue('');

  };

  return (
    <div>
     <input value={value} onChange={(e) => setValue(e.target.value)} />
     <button onClick={() => handleAdd(value)}>添加</button>
    </div>
  );
};

export default TodoInput;
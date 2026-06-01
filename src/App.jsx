import { useState, useEffect } from 'react';

function App() {

  const [background, setBackground] = useState(() => {
    return localStorage.getItem('bgColor') || 'white';
  });

  useEffect(() => {
    localStorage.setItem('bgColor', background);
  }, [background]);

  return (
    <div className="flex justify-center min-h-screen gap-40 items-end p-20"
      style={{backgroundColor: background}}
    >
      <button 
        className='bg-red-700 h-12 w-24 rounded-full' 
        onClick={() => setBackground('red')}>
          RED
      </button>
      <button 
        className='bg-blue-600 h-12 w-24 rounded-full' 
        onClick={() => setBackground('blue')}>
          BLUE
      </button>
      <button 
        className='bg-green-600 h-12 w-24 rounded-full' 
        onClick={() => setBackground('green')}>
          GREEN
      </button>
      <button 
        className='bg-purple-600 h-12 w-24 rounded-full' 
        onClick={() => setBackground('purple')}>
          PURPLE
      </button>
      <button 
        className='bg-gray-600 h-12 w-24 rounded-full' 
        onClick={() => setBackground('gray')}>
          GRAY
      </button>
      <button 
        className='bg-orange-600 h-12 w-24 rounded-full' 
        onClick={() => setBackground('orange')}>
          ORANGE
      </button>
    </div>
  );
}

export default App;
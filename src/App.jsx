import React, { useState, useRef } from 'react';
import './App.css';

function App() {
  // 검색어를 화면에 표시하기 위한 state(스테이트)
  const [searchText, setSearchText] = useState('');
  
  // input 요소에 접근하기 위한 ref(레프)
  const searchInputRef = useRef(null);
  
  // 검색 버튼 클릭 시 실행되는 handler(핸들러) 함수
  const handleSearch = () => {
    // useRef를 통해 input value(밸류) 가져오기
    const inputValue = searchInputRef.current.value;
    
    // 검색어가 비어있지 않은 경우에만 상태 업데이트
    if (inputValue.trim() !== '') {
      setSearchText(inputValue);
      
      // 검색 후 input field(필드) 초기화
      searchInputRef.current.value = '';
      
      // input에 focus(포커스) 다시 주기
      searchInputRef.current.focus();
    } else {
      // 빈 값인 경우 input에 focus(포커스) 주기
      searchInputRef.current.focus();
      alert('검색할 키워드를 입력해주세요.');
    }
  };
  
  // Enter key(키) 누를 때 검색 실행
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="app">
      <h1>OZ 코딩스쿨</h1>
      <p>검색할 키워드를 입력한 후 검색 버튼을 클릭하세요.</p>
      
      <div className="search-container">
        <input
          ref={searchInputRef}
          type="text"
          placeholder="검색어를 입력하세요..."
          onKeyPress={handleKeyPress}
          className="search-input"
        />
        <button onClick={handleSearch} className="search-button">
          검색
        </button>
      </div>
      
      {/* 검색된 결과 표시 영역 */}
      {searchText && (
        <div className="search-result">
          <h3>검색 결과</h3>
          <p><strong>검색어:</strong> {searchText}</p>
        </div>
      )}
    </div>
  );
}

export default App;

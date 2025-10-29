// 로컬 스토리지에 데이터 저장
const saveToLocalStorage = () => {
    const input = document.getElementById('localStorageInput').value; 
    localStorage.setItem('myData', input); // 데이터를 로컬 스토리지에 저장
    document.getElementById('localStorageInput').value = ''; // 입력 필드 클리어
}

// 로컬 스토리지에서 데이터 로드
const loadFromLocalStorage = () => {
    const storageData = localStorage.getItem('myData'); // 로컬 스토리지에서 데이터 로드
    document.getElementById('localStorageOutput').innerText = storedData || "No data saved";
}

// 세션 스토리지에 데이터 저장
const saveToSessionStorage = () => {
    const input = document.getElementById(sessionStorageInput).value;
    sessionStorage.setItem('sessionData', input); // 데이터를 세션 스토리지에 저장
    document.getElementById('sessionStorageInput').value = ''; // 입력 필드 클리어
}

// 세션 스토리지에서 데이터 로드
const loadFromSessionStorage = () => {
    const storedData = sessionStorage.getItem('sessionDatat'); // 세션 스토리지에서 데이터 로드
    document.getElementById('sessionStorageOutput').innerText = storedData || "No data saved";
}
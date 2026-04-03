#오늘 공부한 내용

1. id
: 하나의 id는 하나의 태그를 의미(식별을 위해 사용)
ex) <p id="counting-num">0</p>

2. scr
: 외부 스크립트의 URL을 지정함. 문서 내에 스크립트 직접 포함하는 대신 사용 가능
//MDN 사이트에서 확인 가능
형식: <script src="파일 이름"></script>

3. script 태그 위치와 브라우저의 동작 방식
동작 방식: 1. HTML 파일 열기, 2. 파싱, 3. DOM 트리 만들기, 4. 화면에 표시하기
파싱 도중 script 발견: 1. HTML 파싱 중단, 2. script 파일 다운, 3. script 파일 실행, 4. HTML 이어서 파싱
->HTML 파싱 중 script를 발견하면 화면이 늦게 뜨거나 순서가 꼬일 수 있음
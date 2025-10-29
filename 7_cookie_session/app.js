import express from 'express';
import session from 'express-session';

const app = express();
app.use(express.json()); // JSON 요청 본문을 파싱하기 위해

app.use(
    session({
        secret: 'yourSecretKey',
        saveUninitialized: true,
        resave: false,
        cookie: {
            maxAge: 24 * 60 * 60 * 1000, // 쿠키 유효 시간 (예: 1일)
        },
    }),
);

// 로그인 API
app.post('/users/login', (request, response) => {
    const {email, password} = request.body;
    
    if (!email || !password) {
        return response.status(400).json({
            status: 400,
            message: '이메일 또는 패스워드를 제공해주세요.',
            data: null,
        });
    }
    
    request.session.email = email;

    return response.status(200).json({
        status: 200,
        message: `환영합니다. ${email}님!`,
        data: {
            // 보안상의 이유로 data로 세션을 리턴하면 안됨.
            // 세션 발급 확인을 위해 바디로 리턴
            sessionID: request.sessionID,
        },
    });
});

// 로그아웃 API
app.get('/users/logout', (request, response) => {
    request.session.destroy(error => {
        if (error) {
            return response.status(500).json({
                status: 500,
                message: '로그아웃 중 문제가 발생했습니다.',
                data: null,
            });
        }
        
        return response.status(200).json({
            status: 200,
            message: '성공적으로 로그아웃되었습니다.',
            data: null,
        });
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`서버가 ${PORT}번 포트에서 실행중입니다.`);
})
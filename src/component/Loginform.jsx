import { Link } from 'react-router-dom';
//이미지
import Xgray from '../assets/x_gray.svg'
import Eye from '../assets/login-eye.svg'
import Logob from '../assets/login-logo-b.png'

const Loginform = () => {
  return(
    <>
    <div id="wrap">
      <div className="inner">

        <div className='logowrap'>
          <p>소중한 사람을 위한 믿음직한 선택</p>
          <img className='logob' src={Logob} alt="lifemind-logo" />
        </div>
        

        <fieldset className="field02">
          <legend>인풋박스 아이콘 추가</legend>
          <div className="input-icon">
            <input type="text" placeholder="아이디를 입력해주세요." />
            <span><img className='login-icon' src={Xgray} alt="지우기" /></span>
          </div>
          <div className="input-icon">
            <input type="text" placeholder="비밀번호를 입력해주세요." />
            <span><img className='login-icon' src={Eye} alt="지우기" /></span>
          </div>
        </fieldset>

        <div className="login-btn-top">
          <Link to="/signup">회원가입</Link>
          <div>
            <a href="#">아이디 찾기</a>
            <a href="#">비밀번호 찾기</a>
          </div>

          
        </div>
          <button type="button" className="btn-big-01">로그인</button>
      </div>
    </div>
      
    
    </>
  )
}

export default Loginform
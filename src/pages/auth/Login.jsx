import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Alert,
  Button,
  Card,
  CardBody,
  CardHeader,
  Col,
  Container,
  Form,
  FormGroup,
  Input,
  InputGroup,
  InputGroupText,
  Row,
} from 'reactstrap';
import { useAuth } from '../../hooks/useAuth';
import { DASHBOARD_PATH } from '../../routes/routeConfig';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [usernameState, setUsernameState] = useState('');
  const [passwordState, setPasswordState] = useState('');
  const [usernameFocused, setUsernameFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(DASHBOARD_PATH, { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const validateFields = () => {
    const nextUsernameState = username.trim() === '' ? 'invalid' : 'valid';
    const nextPasswordState = password === '' ? 'invalid' : 'valid';

    setUsernameState(nextUsernameState);
    setPasswordState(nextPasswordState);

    return nextUsernameState === 'valid' && nextPasswordState === 'valid';
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMessage('');

    if (!validateFields()) {
      setErrorMessage('Lütfen zorunlu alanları doldurun.');
      return;
    }

    setSubmitting(true);
    const result = login(username.trim(), password);
    setSubmitting(false);

    if (!result.success) {
      setErrorMessage(result.message);
      setUsernameState('invalid');
      setPasswordState('invalid');
      return;
    }

    navigate(DASHBOARD_PATH, { replace: true });
  };

  return (
    <div className="login-page">
      <div className="login-page__header bg-gradient-default">
        <Container>
          <div className="login-page__header-content text-center">
            <h1 className="login-page__title text-white">
              University Data Management System
            </h1>
            <p className="login-page__subtitle text-white">
              Yönetim bilgi sistemine giriş yapın
            </p>
          </div>
        </Container>
      </div>

      <Container className="login-page__container mt--8 pb-5">
        <Row className="justify-content-center">
          <Col lg="5" md="7" sm="10" xs="12">
            <Card className="login-card shadow border-0">
              <CardHeader className="bg-transparent pb-3">
                <div className="text-center mt-2 mb-1">
                  <h3 className="login-card__heading mb-0">Giriş Yap</h3>
                  <p className="login-card__hint text-muted mb-0 mt-2">
                    Kullanıcı adı ve şifrenizle oturum açın
                  </p>
                </div>
              </CardHeader>
              <CardBody className="px-lg-5 py-lg-4">
                {errorMessage ? (
                  <Alert color="danger" className="login-alert">
                    {errorMessage}
                  </Alert>
                ) : null}

                <Form
                  className="needs-validation"
                  noValidate
                  onSubmit={handleSubmit}
                >
                  <FormGroup
                    className={`mb-3 ${usernameFocused ? 'focused' : ''}`}
                  >
                    <label
                      className="form-control-label"
                      htmlFor="login-username"
                    >
                      Kullanıcı Adı <span className="text-danger">*</span>
                    </label>
                    <InputGroup className="input-group-merge input-group-alternative">
                      <InputGroupText>
                        <i className="fas fa-user" aria-hidden="true" />
                      </InputGroupText>
                      <Input
                        id="login-username"
                        name="username"
                        type="text"
                        placeholder="ornek.kullanici"
                        autoComplete="username"
                        value={username}
                        valid={usernameState === 'valid'}
                        invalid={usernameState === 'invalid'}
                        onFocus={() => setUsernameFocused(true)}
                        onBlur={() => setUsernameFocused(false)}
                        onChange={(event) => {
                          const value = event.target.value;
                          setUsername(value);
                          setUsernameState(
                            value.trim() === '' ? 'invalid' : 'valid'
                          );
                          setErrorMessage('');
                        }}
                      />
                      <div className="invalid-feedback">
                        Lütfen kullanıcı adınızı girin.
                      </div>
                    </InputGroup>
                  </FormGroup>

                  <FormGroup
                    className={`mb-4 ${passwordFocused ? 'focused' : ''}`}
                  >
                    <label
                      className="form-control-label"
                      htmlFor="login-password"
                    >
                      Şifre <span className="text-danger">*</span>
                    </label>
                    <InputGroup className="input-group-merge input-group-alternative">
                      <InputGroupText>
                        <i className="fas fa-lock" aria-hidden="true" />
                      </InputGroupText>
                      <Input
                        id="login-password"
                        name="password"
                        type="password"
                        placeholder="Şifre"
                        autoComplete="current-password"
                        value={password}
                        valid={passwordState === 'valid'}
                        invalid={passwordState === 'invalid'}
                        onFocus={() => setPasswordFocused(true)}
                        onBlur={() => setPasswordFocused(false)}
                        onChange={(event) => {
                          const value = event.target.value;
                          setPassword(value);
                          setPasswordState(value === '' ? 'invalid' : 'valid');
                          setErrorMessage('');
                        }}
                      />
                      <div className="invalid-feedback">
                        Lütfen şifrenizi girin.
                      </div>
                    </InputGroup>
                  </FormGroup>

                  <div className="text-center">
                    <Button
                      className="login-submit-btn my-2"
                      color="primary"
                      type="submit"
                      disabled={submitting}
                    >
                      {submitting ? 'Giriş yapılıyor...' : 'Giriş Yap'}
                    </Button>
                  </div>
                </Form>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Login;

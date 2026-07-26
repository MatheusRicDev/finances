import styled from 'styled-components'
import Sidebar from './components/Sidebar/Sidebar'
import Header from './components/Header/Header'
import AppRoutes from './routes/AppRoutes'

const Layout = styled.div`
  display: flex;
  min-height: 100vh;
`

const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
`

const Main = styled.main`
  flex: 1;
  padding: 0 32px 32px;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 0 16px 80px;
  }
`

export default function App() {
  return (
    <Layout>
      <Sidebar />
      <Content>
        <Main>
          <Header />
          <AppRoutes />
        </Main>
      </Content>
    </Layout>
  )
}

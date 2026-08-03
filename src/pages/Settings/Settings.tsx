import styled from 'styled-components'
import Card from '../../components/Card/Card'
import Button from '../../components/Button/Button'
import { useTheme } from '../../context/ThemeContext'
import { useFinance } from '../../context/FinanceContext'
import { getCategory } from '../../utils/categories'
import { FaMoon, FaSun, FaTrash, FaExclamationTriangle } from 'react-icons/fa'

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`

const PageTitle = styled.h2`
  font-size: 20px;
  font-weight: 700;
`

const Section = styled(Card)`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const SectionTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
`

const SectionDesc = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.muted};
  line-height: 1.5;
`

const ThemeRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  background: ${({ theme }) => theme.body};
  border: 1px solid ${({ theme }) => theme.border};
`

const ThemeInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

const ThemeIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: ${({ theme }) => theme.gradient};
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 18px;
`

const ThemeName = styled.span`
  font-weight: 600;
  font-size: 14px;
`

const ThemeBadge = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.muted};
`

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
`

const CategoryItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  background: ${({ theme }) => theme.body};
  border: 1px solid ${({ theme }) => theme.border};
`

const CatIcon = styled.div<{ $color: string }>`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $color }) => `${$color}20`};
  color: ${({ $color }) => $color};
  font-size: 14px;
`

const CatName = styled.span`
  font-size: 13px;
  font-weight: 500;
`

const DangerZone = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-radius: var(--radius-sm);
  background: ${({ theme }) => theme.danger}10;
  border: 1px solid ${({ theme }) => theme.danger}30;
  gap: 16px;
  flex-wrap: wrap;
`

const DangerInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`

const DangerTitle = styled.span`
  font-weight: 600;
  font-size: 14px;
  color: ${({ theme }) => theme.danger};
`

const DangerDesc = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.muted};
`

export default function Settings() {
  const { themeName, toggleTheme } = useTheme()
  const { transactions, deleteTransaction, categories } = useFinance()

  const handleClearAll = () => {
    if (
      window.confirm(
        'Tem certeza que deseja excluir TODAS as transações? Esta ação não pode ser desfeita.'
      )
    ) {
      transactions.forEach((t) => deleteTransaction(t.id))
    }
  }

  return (
    <Wrapper>
      <Card>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}
        >
          <div>
            <div
              style={{
                fontSize: 12,
                color: 'var(--muted)',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                marginBottom: 4,
              }}
            >
              FinanControl
            </div>
            <PageTitle>Configurações</PageTitle>
          </div>
        </div>
      </Card>

      <Section>
        <SectionTitle>Aparência</SectionTitle>
        <SectionDesc>
          Escolha entre o tema claro e escuro para personalizar a interface.
        </SectionDesc>
        <ThemeRow>
          <ThemeInfo>
            <ThemeIcon>
              {themeName === 'light' ? <FaSun /> : <FaMoon />}
            </ThemeIcon>
            <div>
              <ThemeName>
                Tema {themeName === 'light' ? 'Claro' : 'Escuro'}
              </ThemeName>
              <br />
              <ThemeBadge>
                {themeName === 'light'
                  ? 'Interface clara para ambientes bem iluminados'
                  : 'Interface escura para economizar bateria'}
              </ThemeBadge>
            </div>
          </ThemeInfo>
          <Button $variant="secondary" onClick={toggleTheme}>
            {themeName === 'light' ? (
              <>
                <FaMoon /> Ativar Escuro
              </>
            ) : (
              <>
                <FaSun /> Ativar Claro
              </>
            )}
          </Button>
        </ThemeRow>
      </Section>

      <Section>
        <SectionTitle>Categorias</SectionTitle>
        <SectionDesc>
          Categorias disponíveis para classificar suas transações.
        </SectionDesc>
        <CategoryGrid>
          {categories.map((cat) => {
            const category = getCategory(cat)
            const Icon = category.icon
            return (
              <CategoryItem key={cat}>
                <CatIcon $color={category.color}>
                  <Icon />
                </CatIcon>
                <CatName>{cat}</CatName>
              </CategoryItem>
            )
          })}
        </CategoryGrid>
      </Section>

      <Section>
        <SectionTitle>Informações</SectionTitle>
        <SectionDesc>Dados sobre seu uso do aplicativo.</SectionDesc>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12,
          }}
        >
          <InfoBox>
            <InfoLabel>Total de Transações</InfoLabel>
            <InfoValue>{transactions.length}</InfoValue>
          </InfoBox>
          <InfoBox>
            <InfoLabel>Armazenamento</InfoLabel>
            <InfoValue>Local (navegador)</InfoValue>
          </InfoBox>
        </div>
      </Section>

      <Section>
        <SectionTitle>Gerenciar Dados</SectionTitle>
        <DangerZone>
          <DangerInfo>
            <DangerTitle>
              <FaExclamationTriangle style={{ marginRight: 6 }} />
              Excluir todos os dados
            </DangerTitle>
            <DangerDesc>
              Remove permanentemente todas as transações. Esta operação não pode
              ser desfeita.
            </DangerDesc>
          </DangerInfo>
          <Button $variant="danger" onClick={handleClearAll}>
            <FaTrash /> Limpar Tudo
          </Button>
        </DangerZone>
      </Section>
    </Wrapper>
  )
}

const InfoBox = styled.div`
  padding: 14px;
  border-radius: var(--radius-sm);
  background: ${({ theme }) => theme.body};
  border: 1px solid ${({ theme }) => theme.border};
  display: flex;
  flex-direction: column;
  gap: 4px;
`

const InfoLabel = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.muted};
`

const InfoValue = styled.span`
  font-size: 20px;
  font-weight: 700;
`

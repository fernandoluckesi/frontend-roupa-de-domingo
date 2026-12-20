import { useEffect } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { SoftPamonha } from "../components/easter-eggs/SoftPamonha";
import { Button, Container, Section } from "../components/ui";
import { useEasterEggs } from "../contexts/EasterEggContext";
import { restoreHumorWarning } from "../hooks/useHumorWarning";

/**
 * Destino de quem escolhe "Sou pamonha mole, quero sair" no aviso de humor.
 * Rota silenciosa (config/quietRoutes.ts): nenhum modal por cima, só o toast
 * do troféu.
 */

const Wrapper = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing(6)} 0;

  h1 {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: clamp(1.8rem, 5.5vw, 3rem);
    line-height: 1.1;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.accent};
    margin: ${({ theme }) => theme.spacing(5)} 0 ${({ theme }) => theme.spacing(3)};
  }

  p {
    color: ${({ theme }) => theme.colors.textSoft};
    max-width: 42ch;
    margin: 0 auto ${({ theme }) => theme.spacing(7)};
  }
`;

export default function Goodbye() {
  const { discover } = useEasterEggs();

  // Easter egg PAMONHA_MOLE: amarelar no aviso de entrada
  useEffect(() => {
    // Vindo da dica em /trofeus a pagina chegaria rolada, cortando a pamonha
    window.scrollTo(0, 0);
    restoreHumorWarning();
    void discover("PAMONHA_MOLE");
  }, [discover]);

  return (
    <Section $tight>
      <Container>
        <Wrapper>
          <SoftPamonha />
          <h1>Que tistreza</h1>
          <p>
            Retrato fiel de quem tem medo de uma loja de camiseta.
          </p>
          <Button
            as={Link}
            to="/"
            $size="lg"
            style={{ textDecoration: "none" }}
          >
            Ir para a tela inicial
          </Button>
        </Wrapper>
      </Container>
    </Section>
  );
}

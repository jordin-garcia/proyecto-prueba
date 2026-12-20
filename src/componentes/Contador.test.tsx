import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { Contador } from './Contador';

afterEach(cleanup);

function botonClics() {
  return screen.getByRole('button', { name: /Clics/ });
}

function botonReiniciar() {
  return screen.getByRole('button', { name: 'Volver a 0' }) as HTMLButtonElement;
}

test('muestra Clics: 0 al inicio y suma uno por cada clic', () => {
  render(<Contador />);
  const boton = botonClics();
  expect(boton.textContent).toBe('Clics: 0');
  fireEvent.click(boton);
  fireEvent.click(boton);
  expect(boton.textContent).toBe('Clics: 2');
});

test('la frase de clics se actualiza con cada clic y al volver a 0', () => {
  render(<Contador />);
  const frase = () => {
    const elemento = botonReiniciar().nextElementSibling;
    expect(elemento?.tagName).toBe('P');
    return elemento?.textContent;
  };
  expect(frase()).toBe('Todavía no has hecho clic');
  fireEvent.click(botonClics());
  expect(frase()).toBe('Has hecho 1 clic');
  fireEvent.click(botonClics());
  expect(frase()).toBe('Has hecho 2 clics');
  fireEvent.click(botonReiniciar());
  expect(frase()).toBe('Todavía no has hecho clic');
});

test('Volver a 0 empieza desactivado', () => {
  render(<Contador />);
  expect(screen.getAllByRole('button')).toHaveLength(2);
  expect(botonReiniciar().disabled).toBe(true);
});

test('Volver a 0 se activa tras un clic', () => {
  render(<Contador />);
  fireEvent.click(botonClics());
  expect(botonClics().textContent).toBe('Clics: 1');
  expect(botonReiniciar().disabled).toBe(false);
});

test('Volver a 0 vuelve a 0, se desactiva y permite contar de nuevo', () => {
  render(<Contador />);
  for (let i = 0; i < 3; i++) fireEvent.click(botonClics());
  expect(botonClics().textContent).toBe('Clics: 3');
  fireEvent.click(botonReiniciar());
  expect(botonClics().textContent).toBe('Clics: 0');
  expect(botonReiniciar().disabled).toBe(true);
  fireEvent.click(botonClics());
  expect(botonClics().textContent).toBe('Clics: 1');
});

'use client';

import { ReactNode } from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { store, persistor } from 'store';
import { ThemeProvider } from 'styles/ThemeProvider';
import { ReservationsProvider } from 'providers/reservations-context/reservations.provider';
import { AutoresFiltroProvider } from 'providers/autores-filtro-context/autores-filtro.provider';

type ProvidersProps = {
  children: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return (
    <ReduxProvider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider>
          <ReservationsProvider>
            <AutoresFiltroProvider>
              {children}
              <ToastContainer position="top-right" autoClose={4000} />
            </AutoresFiltroProvider>
          </ReservationsProvider>
        </ThemeProvider>
      </PersistGate>
    </ReduxProvider>
  );
}

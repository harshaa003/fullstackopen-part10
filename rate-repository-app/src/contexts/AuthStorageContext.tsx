
import { createContext, type ReactNode } from 'react';

import { authStorage } from '@/utils/authStorage';

const AuthStorageContext = createContext(authStorage);

type AuthStorageProviderProps = {
  children: ReactNode;
};

export const AuthStorageProvider = ({
  children,
}: AuthStorageProviderProps) => {
  return (
    <AuthStorageContext.Provider value={authStorage}>
      {children}
    </AuthStorageContext.Provider>
  );
};

export default AuthStorageContext;

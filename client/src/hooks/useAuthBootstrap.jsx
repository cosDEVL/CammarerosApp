import { useEffect, useRef } from "react";
import httpClient from "../api/httpClient";


export function useAuthBootstrap(authDispatch) {

  useEffect(() => {
    const controller = new AbortController();
    
    async function bootstrap() {
      try {

        const { data } = await httpClient.get('/self/data', {
          signal: controller.signal
        });

        if (data?.status !== 'ok') {
          authDispatch({ type: 'LOGOUT' });
          return;
        }
        
        authDispatch({
          type: 'LOGIN',
          payload: { user: data.data.user }
        })



      } catch (err) {
        if (controller.signal.aborted || err?.code === 'ERR_CANCELED') {
          return;
        }

        authDispatch({ type: 'LOGOUT' });
        
      }
    }

    bootstrap().catch((err) => { console.log(err) });

    return () => {
      controller.abort();
    }

  }, [authDispatch])

}
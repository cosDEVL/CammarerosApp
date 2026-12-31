import { useEffect, useState } from 'react';
import './styles/team.css';
import httpClient from '../../api/httpClient';
import { NavLink, Outlet } from 'react-router';

function Team() {

  const [membersList, setMembersList] = useState([]);
  const [locationsList, setLocationsList] = useState([]);

  useEffect(() => {

    const controller = new AbortController();

    async function getMembers() {
      try {
        
        const { data } = await httpClient.get('/members');

        if (data?.status !== 'ok' || !data.data.members) throw Error("Error in getting members");

        setMembersList(data.data.members);

      } catch (error) {

        setMembersList([]);

        if (controller.signal.aborted || error?.code === 'ERR_CANCELED') {
          return;
        }

        if (error.response) {
          console.log(error.response.data.message);
        } else if (error.request) {
          console.log(error.request);
        } else {
          console.log(error);
        }

        
      }
    }

    getMembers().catch(err => {
      console.log(err);
    })

    return () => controller.abort();

  }, []);

  useEffect(() => {

    const controller = new AbortController();

    async function getLocations() {
      try {
        
        const { data } = await httpClient.get('/locations');

        if (data?.status !== 'ok' || !data.data.locations) throw Error("Error in getting locations");

        setLocationsList(data.data.locations);

      } catch (error) {

        setLocationsList([]);

        if (controller.signal.aborted || error?.code === 'ERR_CANCELED') {
          return;
        }

        if (error.response) {
          console.log(error.response.data.message);
        } else if (error.request) {
          console.log(error.request);
        } else {
          console.log(error);
        }

        
      }
    }

    getLocations().catch(err => {
      console.log(err);
    })

    return () => controller.abort();

  }, [])

  return (
    <>
      {
        membersList.length > 0 && (
          <>
            <div className="page-header">
              <h1 className='title'>Members & Locations</h1>
              <p className='desc'>Here you can manage members and locations</p>
            </div>

            <div className="navigation">
              <NavLink className='nav-link' to='members'>Members</NavLink>
              <NavLink className='nav-link' to='locations'>Locations</NavLink>
            </div>

            <Outlet context={{ membersList, locationsList }} />
          </>
        )
      }
    </>
  )
}

export default Team
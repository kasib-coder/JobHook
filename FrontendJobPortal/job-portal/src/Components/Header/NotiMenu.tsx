import { Notification, Menu, Button, Text, Avatar, Switch, rem, Indicator } from '@mantine/core';
import { IconBell } from '@tabler/icons-react';
import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeUser } from '@/Slices/UserSlice';
import { CheckIcon } from '@phosphor-icons/react';
import { getNotifications, readNotification } from '@/Services/NotiService';



const NotiMenu = () => {

    const navigate = useNavigate();
    const [notifications, setNotifications] = useState<any>([]);
    const user = useSelector((state: any) => state.user);

    useEffect(() => {
        getNotifications(user.id).then((res) => {
            console.log(res);
            setNotifications(res);
        }).catch((err) => {
            console.log(err);
        })
    }, [user]);

    const unread = (index: number) => {

        let notis = [...notifications];
        notis = notis.filter((noti: any, i: number) => i != index);
        setNotifications(notis);

        readNotification(notifications[index].id)
            .then((res) => {
                console.log(res);
            }).catch((err) => {
                console.log(err);
            })
    }
    const [opened, setOpened] = useState(false);



    return (
        <Menu shadow="md" width={400} styles={{ dropdown: { maxWidth: 'calc(100vw - 24px)', maxHeight: '70vh', overflowY: 'auto' } }} opened={opened} onChange={setOpened}>

            <Menu.Target>
                <div className='bg-mine-shaft-900 p-1.5 rounded-full'>
                    <Indicator disabled={notifications.length <= 0} color="brightSun.4" offset={6} size={8} processing>
                        <IconBell stroke={1.5} />
                    </Indicator>
                </div>
            </Menu.Target>

            <Menu.Dropdown onChange={() => setOpened(true)}>

                <div className='flex flex-col gap-1'>

                    {
                        notifications.map((noti: any, index: number) => <Notification
                            key={index} onClick={() => { navigate(noti.route); setOpened(false); unread(index) }}
                            className='hover:bg-mine-shaft-900 cursor-pointer' onClose={() => unread(index)}
                            icon={<CheckIcon size={20} />} color="teal" title={noti.action} mt="md">
                            {noti.message}
                        </Notification>)
                    }

                    {
                        notifications.length == 0 && <div className='text-center text-mine-shaft-300'>
                            No Notification
                        </div>
                    }
                </div>

            </Menu.Dropdown>
        </Menu>



    )

}

export default NotiMenu;
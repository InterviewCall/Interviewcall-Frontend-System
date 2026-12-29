import { redirect } from 'next/navigation';

import { whatsappCommunity } from '@interviewcall/utils';

export default function JoinCommunity() {
    redirect(whatsappCommunity);
}
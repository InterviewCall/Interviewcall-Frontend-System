import { redirect } from 'next/navigation';

import { cfaWhatsappCommunity } from '@interviewcall/utils';

export default function JoinCFACommunity() {
    redirect(cfaWhatsappCommunity);
}
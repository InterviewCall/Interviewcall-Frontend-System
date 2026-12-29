import applyDb from '@interviewcall/config/applyDb';
import ApplyNegative from '@interviewcall/models/ApplyNegative';
import ApplyPositive from '@interviewcall/models/ApplyPositive';
import { ApplyCandidate, CandidateDetails } from '@interviewcall/types';

class ApplyLeadRepository {
    private applyPositive;
    private applyNegative;

    constructor() {
        applyDb.connect();
        this.applyPositive = ApplyPositive;
        this.applyNegative = ApplyNegative;
    }

    async createApplyPositive(data: CandidateDetails): Promise<ApplyCandidate | null> {
        const { candidateEmail, candidatePhone } = data;

        const applyPositive = await this.applyPositive.findOne({
            $and: [
                { candidateEmail },
                { candidatePhone }
            ]
        }).lean();

        if(applyPositive) return null;

        const response = await this.applyPositive.create(data);
        return response;
    }

    async createApplyNegative(data: CandidateDetails): Promise<ApplyCandidate | null> {
        const { candidateEmail, candidatePhone } = data;

        const applyNegative = await this.applyNegative.findOne({
            $and: [
                { candidateEmail },
                { candidatePhone }
            ]
        }).lean();

        if(applyNegative) return null;

        const response = await this.applyNegative.create(data);
        return response;
    }
}

export default ApplyLeadRepository;
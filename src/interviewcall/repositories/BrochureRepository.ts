import applyDb from '@interviewcall/config/applyDb';
// import brochureDb from '@interviewcall/config/brochureDb';
import Brochure, { ICandidate } from '@interviewcall/models/Brochure';
import { UtmData } from '@interviewcall/types';

class BrochureRepository {
    private brochureModel;

    constructor() {
        applyDb.connect();
        this.brochureModel = Brochure;
    }

    async createBrochure(programName: string, candidateName: string, candidateEmail: string, candidateCountryCode: string, candidatePhone: string, utmData: UtmData): Promise<ICandidate | null> {
        const brochure = await this.brochureModel.findOne({
            $and: [
                { candidateEmail },
                { candidatePhone }
            ]
        });

        if(brochure) return null;

        const response = await this.brochureModel.create({
            programName,
            candidateName,
            candidateEmail,
            candidateCountryCode,
            candidatePhone,
            utmData
        });
        return response;
    }
}

export default BrochureRepository;
import ApplyLeadRepository from '@interviewcall/repositories/ApplyLeadRepository';
import ApplyLeadService from '@interviewcall/services/ApplyLeadService';

const applyLeadService = new ApplyLeadService(new ApplyLeadRepository());

export default applyLeadService;
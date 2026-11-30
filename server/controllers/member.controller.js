const resToClient = require('../utils/resToClient');
const memberService = require('../services/member.service');

const getAllMembers = async (req, res, next) => {
    const members = await memberService.getAllMembers();
    resToClient(res, 200, 'ok', 'Members retrieved successfully', { members });
}

const getMemberById = async (req, res, next) => {
    const member = await memberService.getMemberById(req.params.memberId);
    resToClient(res, 200, 'ok', 'Member retrieved successfully', { member });
}

const disableMember = async (req, res, next) => {
    const member = await memberService.disableMember(req.params.memberId, req.user);
    resToClient(res, 200, 'ok', 'Member disabled successfully', { member });
}

const enableMember = async (req, res, next) => {
    const member = await memberService.enableMember(req.params.memberId, req.user);
    resToClient(res, 200, 'ok', 'Member enabled successfully', { member });
}

module.exports = { getAllMembers, getMemberById, disableMember, enableMember }
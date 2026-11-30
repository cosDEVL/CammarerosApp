const AppError = require('../utils/appError');
const memberRepo = require('../repositories/member.repository');

const getAllMembers = async () => {
    return await memberRepo.getAllMembers();
}

const getMemberById = async (memberId) => {
    const member = await memberRepo.getMemberById(memberId);
    if (!member) throw new AppError(404, "Member not found");
    return member;
}

const disableMember = async (memberId, requester) => {
    if (String(memberId) === String(requester.id))
        throw new AppError(403, "You Cannot disable/enable your own account");

    const target = await memberRepo.getMemberById(memberId);
    if (!target) throw new AppError(404, "Member not found");

    if (requester.role === "maitre" && target.role !== "user")
        throw new AppError(403, "You don't have permission to disable/enable this member");

    if (!target.is_active)
        throw new AppError(403, "Member already disabled");

    return await memberRepo.disableMember(memberId);
}

const enableMember = async (memberId, requester) => {
    if (String(memberId) === String(requester.id))
        throw new AppError(409, "You Cannot disable/enable your own account");

    const target = await memberRepo.getMemberById(memberId);
    if (!target) throw new AppError(404, "Member not found");

    if (requester.role === "maitre" && target.role !== "user")
        throw new AppError(403, "You don't have permission to disable/enable this member");

    if (target.is_active)
        throw new AppError(409, "Member already enabled");

    return await memberRepo.enableMember(memberId);
}

module.exports =  { getAllMembers, getMemberById, disableMember, enableMember }
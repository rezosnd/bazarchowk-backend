"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BusinessService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
const client_1 = require("@prisma/client");
let BusinessService = class BusinessService {
    prisma;
    notifications;
    constructor(prisma, notifications) {
        this.prisma = prisma;
        this.notifications = notifications;
    }
    async registerBusiness(ownerId, data) {
        const business = await this.prisma.business.create({
            data: {
                businessName: data.businessName,
                businessType: data.businessType,
                ownerId,
                email: data.email,
                phone: data.phone,
                status: client_1.BusinessStatus.PENDING,
                profile: {
                    create: {
                        description: data.description,
                        languagesSupported: data.languagesSupported || [],
                    }
                },
                locations: {
                    create: {
                        addressLine1: data.addressLine1,
                        city: data.city,
                        state: data.state,
                        pincode: data.pincode,
                        latitude: data.latitude,
                        longitude: data.longitude,
                    }
                }
            },
            include: { profile: true, locations: true }
        });
        await this.notifications.sendInAppNotification(ownerId, 'Registration Submitted', `Your business \${business.businessName} has been submitted for review.`, 'BUSINESS');
        return business;
    }
    async uploadDocument(businessId, ownerId, documentType, documentUrl) {
        const business = await this.prisma.business.findUnique({ where: { id: businessId } });
        if (!business || business.ownerId !== ownerId)
            throw new common_1.BadRequestException('Unauthorized');
        return this.prisma.businessDocument.create({
            data: {
                businessId,
                documentType,
                documentUrl,
            }
        });
    }
    async approveBusiness(businessId, adminId) {
        const updated = await this.prisma.business.update({
            where: { id: businessId },
            data: { status: client_1.BusinessStatus.APPROVED, verificationStatus: 'VERIFIED' }
        });
        await this.prisma.businessAuditLog.create({
            data: {
                businessId,
                action: 'APPROVED',
                performedBy: adminId,
                details: 'Business officially verified and approved by admin.',
            }
        });
        await this.notifications.sendInAppNotification(updated.ownerId, 'Business Approved! 🎉', `Congratulations! \${updated.businessName} is now fully verified and live.`, 'SYSTEM');
        return updated;
    }
    async getMyBusinesses(ownerId) {
        return this.prisma.business.findMany({
            where: { ownerId },
            include: { profile: true, branches: true, documents: true, verifications: true }
        });
    }
};
exports.BusinessService = BusinessService;
exports.BusinessService = BusinessService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService])
], BusinessService);
//# sourceMappingURL=business.service.js.map
"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const prisma_module_1 = require("./prisma/prisma.module");
const addresses_module_1 = require("./addresses/addresses.module");
const notifications_module_1 = require("./notifications/notifications.module");
const categories_module_1 = require("./categories/categories.module");
const shops_module_1 = require("./shops/shops.module");
const products_module_1 = require("./products/products.module");
const inventory_module_1 = require("./inventory/inventory.module");
const search_module_1 = require("./search/search.module");
const cart_module_1 = require("./cart/cart.module");
const orders_module_1 = require("./orders/orders.module");
const payments_module_1 = require("./payments/payments.module");
const reviews_module_1 = require("./reviews/reviews.module");
const realtime_module_1 = require("./realtime/realtime.module");
const appointments_module_1 = require("./appointments/appointments.module");
const delivery_module_1 = require("./delivery/delivery.module");
const wallet_module_1 = require("./wallet/wallet.module");
const loyalty_module_1 = require("./loyalty/loyalty.module");
const ads_module_1 = require("./ads/ads.module");
const business_module_1 = require("./business/business.module");
const voice_ordering_module_1 = require("./voice-ordering/voice-ordering.module");
const ai_assistant_module_1 = require("./ai-assistant/ai-assistant.module");
const analytics_module_1 = require("./analytics/analytics.module");
const throttler_1 = require("@nestjs/throttler");
const cache_manager_1 = require("@nestjs/cache-manager");
const bullmq_1 = require("@nestjs/bullmq");
const health_module_1 = require("./health/health.module");
const roles_module_1 = require("./roles/roles.module");
const files_module_1 = require("./files/files.module");
const support_module_1 = require("./support/support.module");
const coupons_module_1 = require("./coupons/coupons.module");
const billing_module_1 = require("./billing/billing.module");
const markets_module_1 = require("./markets/markets.module");
const settings_module_1 = require("./settings/settings.module");
const audit_module_1 = require("./audit/audit.module");
const activity_module_1 = require("./activity/activity.module");
const email_module_1 = require("./email/email.module");
const events_module_1 = require("./events/events.module");
const queue_module_1 = require("./queue/queue.module");
const cache_module_1 = require("./cache/cache.module");
const monitoring_module_1 = require("./monitoring/monitoring.module");
const security_module_1 = require("./security/security.module");
const fraud_module_1 = require("./fraud/fraud.module");
const backup_module_1 = require("./backup/backup.module");
const city_module_1 = require("./city/city.module");
const super_admin_module_1 = require("./super-admin/super-admin.module");
const settlement_module_1 = require("./settlement/settlement.module");
const franchise_module_1 = require("./franchise/franchise.module");
const commission_module_1 = require("./commission/commission.module");
const finance_module_1 = require("./finance/finance.module");
const cash_verification_module_1 = require("./cash-verification/cash-verification.module");
const schedule_1 = require("@nestjs/schedule");
const communication_module_1 = require("./communication/communication.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            schedule_1.ScheduleModule.forRoot(),
            throttler_1.ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
            cache_manager_1.CacheModule.register({ isGlobal: true, ttl: 300000 }),
            bullmq_1.BullModule.forRoot({ connection: { host: process.env.REDIS_HOST || 'localhost', port: parseInt(process.env.REDIS_PORT || '6379') } }),
            health_module_1.HealthModule,
            roles_module_1.RolesModule,
            files_module_1.FilesModule,
            support_module_1.SupportModule,
            coupons_module_1.CouponsModule,
            billing_module_1.BillingModule,
            markets_module_1.MarketsModule,
            settings_module_1.SettingsModule,
            audit_module_1.AuditModule,
            activity_module_1.ActivityModule,
            email_module_1.EmailModule,
            events_module_1.EventsModule,
            queue_module_1.QueueModule,
            cache_module_1.GlobalCacheModule,
            monitoring_module_1.MonitoringModule,
            security_module_1.SecurityModule,
            fraud_module_1.FraudModule,
            backup_module_1.BackupModule,
            city_module_1.CityModule,
            super_admin_module_1.SuperAdminModule,
            settlement_module_1.SettlementModule,
            franchise_module_1.FranchiseModule,
            commission_module_1.CommissionModule,
            finance_module_1.FinanceModule,
            cash_verification_module_1.CashVerificationModule,
            communication_module_1.CommunicationModule,
            auth_module_1.AuthModule, users_module_1.UsersModule, prisma_module_1.PrismaModule, addresses_module_1.AddressesModule, notifications_module_1.NotificationsModule, categories_module_1.CategoriesModule, shops_module_1.ShopsModule, products_module_1.ProductsModule, inventory_module_1.InventoryModule, search_module_1.SearchModule, cart_module_1.CartModule, orders_module_1.OrdersModule, payments_module_1.PaymentsModule, reviews_module_1.ReviewsModule, realtime_module_1.RealtimeModule, appointments_module_1.AppointmentsModule, delivery_module_1.DeliveryModule, wallet_module_1.WalletModule, loyalty_module_1.LoyaltyModule, ads_module_1.AdsModule, business_module_1.BusinessModule, voice_ordering_module_1.VoiceOrderingModule, ai_assistant_module_1.AiAssistantModule, analytics_module_1.AnalyticsModule
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map
import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { RealtimeService } from './realtime.service';
export declare class RealtimeGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private readonly jwtService;
    private readonly realtimeService;
    server: Server;
    private readonly logger;
    constructor(jwtService: JwtService, realtimeService: RealtimeService);
    handleConnection(client: Socket): Promise<void>;
    handleDisconnect(client: Socket): void;
    handleJoinOrderRoom(client: Socket, orderId: string): {
        event: string;
        data: string;
    };
    handleLeaveOrderRoom(client: Socket, orderId: string): {
        event: string;
        data: string;
    };
    handleUpdateLocation(client: Socket, payload: {
        orderId: string;
        latitude: number;
        longitude: number;
        heading?: number;
        speed?: number;
    }): Promise<void>;
    broadcastOrderStatus(orderId: string, status: string): void;
}

import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CommunicationService } from './communication.service';
import { BroadcastDto, SendMessageDto } from './dto/communication.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Communication')
@Controller('communication')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CommunicationController {
    constructor(private readonly commsService: CommunicationService) { }

    @Post('broadcast')
    @Roles('admin')
    @ApiOperation({ summary: 'Broadcast a message via multiple channels' })
    broadcast(@Body() dto: BroadcastDto) {
        return this.commsService.broadcast(dto);
    }

    @Post('message')
    @Roles('admin', 'teacher')
    @ApiOperation({ summary: 'Send a direct message to a parent' })
    sendMessage(@Body() dto: SendMessageDto) {
        return this.commsService.sendToParent(dto);
    }
}

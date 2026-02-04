import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class CurrencyService {
  private readonly apiKey: string;
  private readonly baseUrl: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.apiKey = this.configService.get<string>('CURRENCY_API_KEY')!;
    this.baseUrl = this.configService.get<string>('CURRENCY_API_BASE_URL')!;
  }

  private async fetch(endpoint: string, params: any = {}) {
    try {
      console.log(' Calling FreeCurrencyAPI:', endpoint, params);

      const response = await firstValueFrom(
        this.httpService.get(`${this.baseUrl}${endpoint}`, {
          params: {
            apikey: this.apiKey,
            ...params,
          },
        }),
      );
      return response.data;
    } catch (error) {
      console.error(error.response?.data || error.message);
      throw new HttpException(
        'Currency API error',
        HttpStatus.BAD_GATEWAY,
      );
    }
  }


  // GET ALL CURRENCIES

  getCurrencies() {
    return this.fetch('/currencies');
  }


  // LATEST CONVERSION (FREE PLAN)
 
  async convert(from: string, to: string, amount: number) {
    // IMPORTANT: no base_currency here
    const data = await this.fetch('/latest', {
      currencies: `${from},${to}`,
      base_currency: `${from}`
    });

    const rates = data.data;
    console.log(rates)

    if (!rates[from] || !rates[to]) {
      throw new HttpException(
        'Invalid currency code',
        HttpStatus.BAD_REQUEST,
      );
    }

    const rate = rates[to];
    const result = amount * rate;
    

    return {
      from,
      to,
      amount,
      rate,
      result ,
      date: new Date().toISOString(),
    };
  }

  // HISTORICAL CONVERSION
 
  async historicalConvert(
    date: string,
    from: string,
    to: string,
    amount: number,
  ) {
    const data = await this.fetch('/historical', {
      date,
      currencies: `${from},${to}`,
      base_currency: `${from}`
    });

    const rates = data.data[date];

    if (!rates[from] || !rates[to]) {
      throw new HttpException(
        'Invalid currency code',
        HttpStatus.BAD_REQUEST,
      );
    }

    const rate = rates[to];
    const result = amount * rate;

    return {
      from,
      to,
      amount,
      rate,
      result,
      date,
    };
  }
}

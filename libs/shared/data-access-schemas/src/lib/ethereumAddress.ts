import { ethers } from 'ethers';
import { z } from 'zod';

export const ethereumAddressSchema = z.string().refine(ethers.utils.isAddress);

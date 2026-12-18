import { BucketConfig } from '../../types/config.types';
import { validateAndExtractAPIConfig } from '../../utils/config.validation';
import { checkTokenConfig } from '../../utils/auth';
import { mediaChainMethods } from './media';
import { objectsChainMethods } from './objects';
import { objectTypesChainMethods } from './objectTypes';
import { objectRevisionsChainMethods } from './objectRevisions';
import { aiChainMethods } from './ai';
import { blocksChainMethods } from './blocks';

export const createBucketClient = (config: BucketConfig) => {
  const bucketConfig: BucketConfig = {
    apiVersion: 'v3',
    apiEnvironment: 'production',
    ...config,
  };
  const apiConfig = validateAndExtractAPIConfig(bucketConfig);
  checkTokenConfig(bucketConfig);

  return {
    objects: objectsChainMethods(bucketConfig, apiConfig),
    objectTypes: objectTypesChainMethods(bucketConfig, apiConfig),
    objectRevisions: objectRevisionsChainMethods(bucketConfig, apiConfig),
    media: mediaChainMethods(bucketConfig, apiConfig),
    ai: aiChainMethods(bucketConfig, apiConfig),
    blocks: blocksChainMethods(bucketConfig, apiConfig),
  };
};

export default createBucketClient;

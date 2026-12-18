import HTTP_METHODS from '../../../constants/httpMethods.constants';
import { APIConfig, BucketConfig } from '../../../types/config.types';
import { InsertObjectRevisionType } from '../../../types/objectRevision.type';
import { GenericObject } from '../../../types/generic.types';
import { previewTokenParam } from '../../../utils/generic.utils';
import { requestHandler } from '../../../utils/request.handler';
import { readHeaders, readKeyParam, writeHeaders } from '../../../utils/auth';
import FindOneChaining from './lib/findOne.chaining';
import FindChaining from './lib/find.chaining';

let headers: GenericObject;

export const objectRevisionsChainMethods = (
  bucketConfig: BucketConfig,
  apiConfig: APIConfig
) => ({
  find<T = any>(objectId: string) {
    const endpoint = `${apiConfig.apiUrl}/buckets/${
      bucketConfig.bucketSlug
    }/objects/${objectId}/revisions?${readKeyParam(
      bucketConfig
    )}${previewTokenParam(bucketConfig.previewToken)}`;
    return new FindChaining<T>(endpoint, bucketConfig).withAuth(() =>
      readHeaders(bucketConfig)
    );
  },

  findOne<T = any>({
    objectId,
    revisionId,
  }: {
    objectId: string;
    revisionId: string;
  }) {
    const endpoint = `${apiConfig.apiUrl}/buckets/${
      bucketConfig.bucketSlug
    }/objects/${objectId}/revisions/${revisionId}?${readKeyParam(
      bucketConfig
    )}${previewTokenParam(bucketConfig.previewToken)}`;
    return new FindOneChaining<T>(endpoint, bucketConfig).withAuth(() =>
      readHeaders(bucketConfig)
    );
  },

  async insertOne(objectId: string, data: InsertObjectRevisionType) {
    const endpoint = `${apiConfig.apiUrl}/buckets/${bucketConfig.bucketSlug}/objects/${objectId}/revisions`;
    headers = await writeHeaders(bucketConfig);
    return requestHandler(HTTP_METHODS.POST, endpoint, data, headers);
  },
});

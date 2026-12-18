import HTTP_METHODS from '../../../constants/httpMethods.constants';
import { APIConfig, BucketConfig } from '../../../types/config.types';
import { GenericObject } from '../../../types/generic.types';
import { requestHandler } from '../../../utils/request.handler';
import { readHeaders, readKeyParam, writeHeaders } from '../../../utils/auth';

let headers: GenericObject;
export const objectTypesChainMethods = (
  bucketConfig: BucketConfig,
  apiConfig: APIConfig
) => ({
  async find() {
    const endpoint = `${apiConfig.apiUrl}/buckets/${
      bucketConfig.bucketSlug
    }/object-types?${readKeyParam(bucketConfig)}`;
    return requestHandler(
      HTTP_METHODS.GET,
      endpoint,
      undefined,
      await readHeaders(bucketConfig)
    );
  },

  async findOne(slug: string) {
    const endpoint = `${apiConfig.apiUrl}/buckets/${
      bucketConfig.bucketSlug
    }/object-types/${slug}?${readKeyParam(bucketConfig)}`;
    return requestHandler(
      HTTP_METHODS.GET,
      endpoint,
      undefined,
      await readHeaders(bucketConfig)
    );
  },

  async insertOne(data: GenericObject) {
    const endpoint = `${apiConfig.apiUrl}/buckets/${bucketConfig.bucketSlug}/object-types`;
    headers = await writeHeaders(bucketConfig);
    return requestHandler(HTTP_METHODS.POST, endpoint, data, headers);
  },

  async updateOne(slug: string, updates: GenericObject) {
    const endpoint = `${apiConfig.apiUrl}/buckets/${bucketConfig.bucketSlug}/object-types/${slug}`;
    headers = await writeHeaders(bucketConfig);
    return requestHandler(HTTP_METHODS.PATCH, endpoint, updates, headers);
  },

  async deleteOne(slug: string) {
    const endpoint = `${apiConfig.apiUrl}/buckets/${bucketConfig.bucketSlug}/object-types/${slug}`;
    headers = await writeHeaders(bucketConfig);
    return requestHandler(HTTP_METHODS.DELETE, endpoint, null, headers);
  },
});

/**
 * Helper to paginate Mongoose queries
 * @param {Model} model Mongoose model
 * @param {Object} query Query filter object
 * @param {Object} reqQuery Request query object containing page, limit, sort, etc.
 * @returns {Object} Data and pagination meta
 */
exports.paginate = async (model, query = {}, reqQuery = {}) => {
  const page = parseInt(reqQuery.page, 10) || 1;
  const limit = parseInt(reqQuery.limit, 10) || 10;
  const startIndex = (page - 1) * limit;
  
  let queryBuilder = model.find(query);
  
  // Sorting
  if (reqQuery.sort) {
    const sortBy = reqQuery.sort.split(',').join(' ');
    queryBuilder = queryBuilder.sort(sortBy);
  } else {
    queryBuilder = queryBuilder.sort('-createdAt');
  }

  const total = await model.countDocuments(query);
  const data = await queryBuilder.skip(startIndex).limit(limit);

  const pagination = {
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit)
  };

  return { data, pagination };
};
